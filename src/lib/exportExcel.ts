import ExcelJS from "exceljs";
import { supabase } from "@/integrations/supabase/client";
import { toast } from "sonner";
import { fetchAllRows } from "@/lib/fetchAllRows";
import { completeExportColumns, documentationEntries, exportLabel, exportValue, normalizeExportRow, matchingContact, type ExportColumn, type ExportRow } from "@/lib/excelExportData";

export interface ExportConfig {
  filename: string;
  sheetName: string;
  data: ExportRow[];
  columns: ExportColumn[];
  service?: boolean;
  excluded?: string[];
  extraSheets?: Omit<ExportConfig, "filename" | "extraSheets">[];
}

function downloadExcel(buffer: ArrayBuffer, filename: string) {
  const url = URL.createObjectURL(new Blob([buffer], { type: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet" }));
  const link = document.createElement("a");
  link.href = url; link.download = `${filename}.xlsx`;
  document.body.appendChild(link); link.click(); link.remove();
  setTimeout(() => URL.revokeObjectURL(url), 30_000);
}

async function mediaUrl(source: string): Promise<string> {
  const storage = source.match(/\/storage\/v1\/object\/(?:public|sign|authenticated)\/([^/]+)\/([^?]+)/);
  if (storage && new URL(source).origin === new URL(import.meta.env.VITE_SUPABASE_URL).origin) {
    const { data, error } = await supabase.storage.from(storage[1]).createSignedUrl(decodeURIComponent(storage[2]), 3600);
    if (error || !data?.signedUrl) throw new Error("Tidak dapat mengakses berkas privat");
    return data.signedUrl;
  }
  if (/^https?:\/\//i.test(source) || source.startsWith("data:image/")) return source;
  const { data, error } = await supabase.storage.from("kepenghunian-files").createSignedUrl(source, 3600);
  if (error || !data?.signedUrl) throw new Error("Tidak dapat mengakses berkas privat");
  return data.signedUrl;
}

async function thumbnail(url: string): Promise<string | null> {
  const response = await fetch(url, { signal: AbortSignal.timeout(12_000) });
  if (!response.ok) throw new Error("Berkas tidak tersedia atau tidak diizinkan");
  const blob = await response.blob();
  if (!blob.type.startsWith("image/")) {
    if (/pdf|video/.test(blob.type) || /\.(pdf|mp4|webm|mov)(?:[?#]|$)/i.test(url)) return null;
    if (blob.type !== "application/octet-stream") throw new Error("Sumber tidak mengembalikan gambar");
  }
  const bitmap = await createImageBitmap(blob);
  try {
    const canvas = document.createElement("canvas");
    const scale = Math.min(1, 160 / bitmap.width, 110 / bitmap.height);
    canvas.width = Math.max(1, Math.round(bitmap.width * scale)); canvas.height = Math.max(1, Math.round(bitmap.height * scale));
    const ctx = canvas.getContext("2d");
    if (!ctx) throw new Error("Gambar tidak dapat diproses");
    ctx.fillStyle = "white"; ctx.fillRect(0, 0, canvas.width, canvas.height); ctx.drawImage(bitmap, 0, 0, canvas.width, canvas.height);
    return canvas.toDataURL("image/jpeg", 0.75);
  } finally { bitmap.close(); }
}

const unitKey = (v: string) => (v || "").toUpperCase().replace(/[^A-Z0-9]/g, "").replace(/^T(?=[ABCD])/, "");

/** Uses only authorized contacts and exact name + unit matches, never another occupant's number. */
async function addContacts(rows: ExportRow[], workbook: ExcelJS.Workbook) {
  const units = new Set(rows.map(r => unitKey(r.unit_number)).filter(Boolean));
  if (!units.size) return;
  const [residents, updates] = await Promise.all([
    fetchAllRows(supabase.from("penghuni").select("id,full_name,phone,unit_number,units:unit_id(unit_number)")),
    fetchAllRows(supabase.from("penghuni_updates").select("id,full_name,phone,unit_number")),
  ]);
  const contacts = [...residents.data.map(r => ({ ...r, source: "Data Penghuni" })), ...updates.data.map(r => ({ ...r, source: "Pemutakhiran Data" }))]
    .map(r => ({ ...r, unit_number: r.unit_number || (r as any).units?.unit_number || "" }))
    .filter(r => units.has(unitKey(r.unit_number)) && r.phone);
  let ws = workbook.getWorksheet("Kontak Unit");
  if (!ws) {
    ws = workbook.addWorksheet("Kontak Unit");
    ws.columns = [{ header: "Nomor Unit", key: "unit_number", width: 16 }, { header: "Nama", key: "full_name", width: 30 }, { header: "Nomor Telepon", key: "phone", width: 24 }, { header: "Sumber", key: "source", width: 25 }];
    ws.getRow(1).font = { bold: true };
  }
  const seen = new Set<string>();
  ws.eachRow((r, n) => { if (n > 1) seen.add([r.getCell(1).text, r.getCell(2).text, r.getCell(3).text, r.getCell(4).text].join("|")); });
  contacts.forEach(r => {
    const key = [r.unit_number, r.full_name, String(r.phone), r.source].join("|");
    if (!seen.has(key)) { ws!.addRow({ ...r, phone: String(r.phone) }); seen.add(key); }
  });
  for (const row of rows) {
    if (row.phone) continue;
    const match = matchingContact(row, contacts);
    if (match) { row.phone = match.phone; row.phone_source = match.source; }
    else row.phone_source = "Nomor belum tersedia atau tidak cocok persis; lihat Kontak Unit";
  }
}

export async function createExportWorkbook(config: ExportConfig, onProgress?: (done: number, total: number) => void) {
  const workbook = new ExcelJS.Workbook();
  const primary = workbook.addWorksheet(config.sheetName.slice(0, 31));
  let failedMedia = 0, embeddedMedia = 0;
  const docs = workbook.addWorksheet("Dokumentasi");
  docs.columns = [
    { header: "Layanan", key: "service", width: 24 }, { header: "Baris Data", key: "row", width: 12 },
    { header: "ID Data", key: "id", width: 38 }, { header: "Nomor Unit", key: "unit", width: 16 },
    { header: "Nama", key: "name", width: 28 }, { header: "Jenis Dokumentasi", key: "kind", width: 25 },
    { header: "Sumber Asli / Lokasi Berkas", key: "source", width: 50 }, { header: "Link Akses", key: "link", width: 40 },
    { header: "Keterangan", key: "status", width: 45 }, { header: "Gambar", key: "image", width: 26 },
  ];
  const cache = new Map<string, Promise<{ url: string; image: string | null; error?: string }>>();
  const images = new Map<string, number>();
  const jobs: (() => Promise<void>)[] = [];
  for (const part of [config, ...(config.extraSheets || [])]) {
    const rows = part.service ? part.data.map(normalizeExportRow) : part.data.map(r => ({ ...r }));
    if (part.service) await addContacts(rows, workbook);
    const columns = completeExportColumns(rows, part.columns, part.excluded);
    const ws = part === config ? primary : workbook.addWorksheet(part.sheetName.slice(0, 31));
    ws.columns = columns.map(c => ({ header: c.header, key: c.key, width: c.width || 22 }));
    ws.views = [{ state: "frozen", ySplit: 1 }];
    rows.forEach((r, index) => {
      const values: ExportRow = {};
      columns.forEach(c => { values[c.key] = exportValue(r[c.key]); });
      ws.addRow(values);
      for (const doc of documentationEntries(r)) {
        const entry = docs.addRow({ service: part.sheetName, row: index + 2, id: r.id || "", unit: r.unit_number || r.unit || "", name: r.penghuni_name || r.owner_name || r.full_name || "", kind: exportLabel(doc.key), source: doc.source, status: "Menyiapkan dokumentasi" });
        jobs.push(async () => {
          try {
            if (!cache.has(doc.source)) cache.set(doc.source, (async () => {
              const url = await mediaUrl(doc.source);
              try { return { url, image: await thumbnail(url) }; }
              catch (error) { return { url, image: null, error: error instanceof Error ? error.message : "Gagal memproses berkas" }; }
            })());
            const result = await cache.get(doc.source)!;
            entry.getCell("link").value = { text: "Buka dokumentasi (akses privat dapat kedaluwarsa)", hyperlink: result.url };
            if (result.error) {
              failedMedia++; entry.getCell("status").value = "Tidak dapat dimuat: periksa akses atau unggah ulang sumber asli. " + result.error;
            } else if (result.image) {
              if (!images.has(doc.source)) images.set(doc.source, workbook.addImage({ base64: result.image, extension: "jpeg" }));
              docs.addImage(images.get(doc.source)!, `J${entry.number}:J${entry.number}`);
              entry.height = 88; entry.getCell("status").value = "Gambar disertakan dalam Excel"; embeddedMedia++;
            } else entry.getCell("status").value = "Dokumen / video: tersedia melalui link, bukan gambar";
          } catch (error) {
            failedMedia++;
            entry.getCell("status").value = "Tidak dapat dimuat: periksa akses atau unggah ulang sumber asli. " + (error instanceof Error ? error.message : "Gagal memproses berkas");
            if (/^https?:\/\//i.test(doc.source)) entry.getCell("link").value = { text: "Buka sumber asli", hyperlink: doc.source };
          }
        });
      }
    });
    ws.getRow(1).font = { bold: true }; ws.getRow(1).alignment = { wrapText: true };
  }
  let cursor = 0, completed = 0;
  await Promise.all(Array.from({ length: Math.min(3, jobs.length) }, async () => {
    while (cursor < jobs.length) { await jobs[cursor++](); completed++; if (completed % 20 === 0 || completed === jobs.length) onProgress?.(completed, jobs.length); }
  }));
  docs.getRow(1).font = { bold: true }; docs.views = [{ state: "frozen", ySplit: 1 }];
  const info = workbook.addWorksheet("Referensi");
  info.columns = [{ header: "Keterangan", key: "key", width: 32 }, { header: "Nilai", key: "value", width: 95 }];
  info.addRows([
    { key: "Jumlah data utama", value: config.data.length }, { key: "Dokumentasi", value: jobs.length },
    { key: "Gambar tertanam", value: embeddedMedia }, { key: "Dokumentasi gagal dimuat", value: failedMedia },
    { key: "Dibuat", value: new Date().toISOString() },
    { key: "Akses", value: "Hanya data sesuai izin akun dan filter. Berkas tidak dijadikan publik." },
    { key: "Foto / link", value: "Gambar tertanam tetap terlihat tanpa koneksi. Link privat sementara dapat kedaluwarsa; sumber asli tetap dicatat." },
    { key: "Nomor telepon", value: "Nomor kosong berarti belum tersedia. Kontak tambahan tidak menggantikan kontak pelapor tanpa kecocokan nama dan unit." },
  ]);
  return { workbook, failedMedia, embeddedMedia };
}

let busy = false;
export async function exportToExcel(config: ExportConfig): Promise<boolean> {
  if (busy) { toast.info("Ekspor sebelumnya masih berjalan"); return false; }
  if (!config.data.length && !config.extraSheets?.some(s => s.data.length)) { toast.info("Tidak ada data untuk diekspor"); return false; }
  busy = true;
  const notice = toast.loading("Menyiapkan seluruh data dan dokumentasi Excel...", { position: "top-center" });
  try {
    const { workbook, failedMedia } = await createExportWorkbook(config, (done, total) => toast.loading(`Menyiapkan dokumentasi ${done}/${total}...`, { id: notice, position: "top-center" }));
    const buffer = await workbook.xlsx.writeBuffer();
    const download = () => downloadExcel(buffer as ArrayBuffer, config.filename);
    const touch = window.matchMedia("(pointer: coarse)").matches;
    if (!touch) download();
    const action = { label: "Unduh Excel", onClick: download };
    if (failedMedia) toast.warning(`Excel siap. ${failedMedia} dokumentasi tidak dapat diakses; sumber dan keterangannya ada di sheet Dokumentasi.`, { id: notice, duration: touch ? Infinity : 30000, action, position: "top-center" });
    else toast.success(`${config.data.length} data beserta dokumentasi berhasil diekspor`, { id: notice, duration: touch ? Infinity : 10000, action, position: "top-center" });
    return true;
  } catch (error) {
    toast.error("Ekspor gagal; file tidak dibuat. " + (error instanceof Error ? error.message : "Gagal mengambil data lengkap"), { id: notice, position: "top-center" });
    return false;
  } finally { busy = false; }
}

// Export configs for each Kepenghunian service
export const parkingExportColumns = [
  { header: "Nama Penghuni", key: "penghuni_name", width: 20 },
  { header: "Unit", key: "unit_number", width: 10 },
  { header: "Telepon", key: "phone", width: 15 },
  { header: "Jenis Kendaraan", key: "vehicle_type", width: 15 },
  { header: "Kartu Member", key: "member_card", width: 18 },
  { header: "No. Polisi", key: "vehicle_number", width: 15 },
  { header: "Jenis Pengajuan", key: "request_type", width: 18 },
  { header: "Periode", key: "period_type", width: 12 },
  { header: "Status Sewa", key: "rental_status", width: 12 },
  { header: "Verifikasi", key: "verification_status", width: 15 },
  { header: "Dibuat", key: "created_at", width: 20 },
];

export const keluhanExportColumns = [
  { header: "Tanggal", key: "created_at", width: 20 },
  { header: "Nama Penghuni", key: "penghuni_name", width: 20 },
  { header: "Unit", key: "unit_number", width: 10 },
  { header: "Subjek", key: "subject", width: 25 },
  { header: "Deskripsi", key: "description", width: 40 },
  { header: "Status", key: "status", width: 12 },
  { header: "Respon", key: "response", width: 30 },
];

export const workPermitExportColumns = [
  { header: "Tanggal Pengajuan", key: "created_at", width: 18 },
  { header: "Nama Penghuni", key: "penghuni_name", width: 20 },
  { header: "Unit", key: "unit_number", width: 10 },
  { header: "Nama Vendor", key: "vendor_name", width: 20 },
  { header: "Deskripsi Pekerjaan", key: "work_description", width: 30 },
  { header: "Jumlah Pekerja", key: "worker_count", width: 15 },
  { header: "Tanggal Mulai", key: "start_date", width: 15 },
  { header: "Tanggal Selesai", key: "end_date", width: 15 },
  { header: "Status", key: "status", width: 12 },
  { header: "Catatan", key: "notes", width: 25 },
];

export const goodsMovementExportColumns = [
  { header: "Waktu", key: "created_at", width: 20 },
  { header: "Unit", key: "unit_number", width: 10 },
  { header: "Nama Penghuni", key: "penghuni_name", width: 20 },
  { header: "Tipe", key: "movement_type", width: 10 },
  { header: "Deskripsi Barang", key: "item_description", width: 30 },
  { header: "Jumlah", key: "quantity", width: 10 },
  { header: "Nama Pembawa", key: "carrier_name", width: 20 },
  { header: "ID Pembawa", key: "carrier_id", width: 20 },
  { header: "QR Code", key: "qr_code", width: 25 },
];

export const accessCardExportColumns = [
  { header: "Tanggal", key: "created_at", width: 20 },
  { header: "Nama Penghuni", key: "penghuni_name", width: 20 },
  { header: "Unit", key: "unit_number", width: 10 },
  { header: "Keterangan", key: "request_type", width: 15 },
  { header: "Jumlah", key: "quantity_requested", width: 10 },
];

export const foreignGuestExportColumns = [
  { header: "Tanggal Input", key: "created_at", width: 18 },
  { header: "Nama Lengkap", key: "full_name", width: 25 },
  { header: "Unit", key: "unit_number", width: 10 },
  { header: "Tempat Lahir", key: "birth_place", width: 18 },
  { header: "Tanggal Lahir", key: "birth_date", width: 15 },
  { header: "Jenis Kelamin", key: "gender", width: 15 },
  { header: "Kewarganegaraan", key: "nationality", width: 18 },
  { header: "No. Paspor", key: "passport_number", width: 20 },
  { header: "Paspor Kadaluarsa", key: "passport_expiry", width: 18 },
  { header: "Check In", key: "check_in_date", width: 15 },
  { header: "Check Out", key: "check_out_date", width: 15 },
];
