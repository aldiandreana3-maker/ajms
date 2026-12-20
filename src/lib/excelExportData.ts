export type ExportRow = Record<string, any>;
export interface ExportColumn { header: string; key: string; width?: number }

const labels: Record<string, string> = {
  phone: "Nomor Telepon", penghuni_name: "Nama Penghuni", owner_name: "Nama Pemilik",
  full_name: "Nama Lengkap", unit_number: "Nomor Unit", email: "Email", notes: "Catatan",
  photo_url: "Dokumentasi", ktp_photo_url: "Foto KTP", stnk_photo_url: "Foto STNK",
  payment_proof_url: "Bukti Pembayaran", rental_agreement_url: "Perjanjian Sewa",
  surat_kuasa_url: "Surat Kuasa", passport_photo_url: "Foto Paspor", created_at: "Tanggal Input",
  updated_at: "Tanggal Diperbarui", card_number: "Nomor Kartu", card_type: "Jenis Kartu",
  issued_at: "Tanggal Terbit", expires_at: "Berlaku Sampai", recorded_by_name: "Petugas Penerima",
  picked_up_by_name: "Petugas Penyerahan", picked_up_by: "Diambil Oleh", picked_up_at: "Tanggal Pengambilan",
  item_name: "Nama Barang", item_type: "Jenis Barang", courier: "Kurir", contact_phone: "Telepon Kontak",
};
export function exportLabel(key: string) { return labels[key] || key.replace(/_/g, " "); }
export function exportValue(value: any): string | number | boolean {
  if (value === null || value === undefined || value === "") return "";
  if (typeof value === "object") return JSON.stringify(value);
  return value;
}
export function normalizeExportRow(row: ExportRow): ExportRow {
  return { ...row,
    unit_number: row.unit_number && row.unit_number !== "-" ? row.unit_number : row.units?.unit_number || "",
    penghuni_name: row.penghuni_name && row.penghuni_name !== "-" ? row.penghuni_name : row.penghuni?.full_name || row.keluhan?.penghuni_name || row.owner_name || row.full_name || "",
    phone: row.phone && row.phone !== "-" ? String(row.phone) : row.penghuni?.phone || row.keluhan?.phone || row.contact_phone || "",
  };
}
export function completeExportColumns(rows: ExportRow[], columns: ExportColumn[], excluded: string[] = []): ExportColumn[] {
  const result = columns.filter(c => !excluded.includes(c.key)).map(c => ({ ...c }));
  const keys = new Set(result.map(c => c.key));
  for (const row of rows) for (const key of Object.keys(row)) {
    if (keys.has(key) || excluded.includes(key)) continue;
    result.push({ header: result.some(c => c.header === exportLabel(key)) ? `${exportLabel(key)} (${key})` : exportLabel(key), key, width: /url|description|notes/.test(key) ? 40 : 22 });
    keys.add(key);
  }
  return result;
}
export function documentationEntries(row: ExportRow) {
  const result: { key: string; source: string }[] = [];
  const visit = (value: any, key: string) => {
    if (Array.isArray(value)) { value.forEach((v, i) => visit(v, `${key}[${i + 1}]`)); return; }
    if (value && typeof value === "object") { Object.entries(value).forEach(([k, v]) => visit(v, `${key}.${k}`)); return; }
    if (typeof value !== "string" || !value.trim()) return;
    if (/(photo|image|media|receipt|proof|document|attachment|agreement|surat_kuasa|ktp|stnk|passport|video).*(url|path|signed)|^(photo|photos|attachments)$/i.test(key)) {
      // Legacy imports can store several source links in one field.
      const links = value.match(/https?:\/\/[^\s,;"<>]+/g);
      (links || [value]).forEach(source => result.push({ key, source }));
    }
  };
  Object.entries(row).forEach(([key, value]) => visit(value, key));
  return result;
}

export function matchingContact(row: ExportRow, contacts: ExportRow[]): { phone: string; source: string } | null {
  const unit = (v: any) => String(v || "").toUpperCase().replace(/[^A-Z0-9]/g, "").replace(/^T(?=[ABCD])/, "");
  const name = (v: any) => String(v || "").trim().toLocaleUpperCase().replace(/\s+/g, " ");
  if (!unit(row.unit_number) || !name(row.penghuni_name)) return null;
  const matches = contacts.filter(c => c.phone && unit(c.unit_number) === unit(row.unit_number) && name(c.full_name) === name(row.penghuni_name));
  const phones = [...new Set(matches.map(c => String(c.phone)))];
  return phones.length === 1 ? { phone: phones[0], source: matches[0].source } : null;
}
