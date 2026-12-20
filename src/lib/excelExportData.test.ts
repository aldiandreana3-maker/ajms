// @ts-expect-error Bun provides the test module at test runtime.
import { expect, test } from "bun:test";
import { completeExportColumns, documentationEntries, normalizeExportRow, exportValue, matchingContact } from "./excelExportData";
import { fetchAllRows } from "./fetchAllRows";

test("semua kolom termasuk telepon dan dokumentasi tidak dibuang", () => {
  const rows = [{ unit_number: "TA0202", penghuni_name: "Budi", phone: "08120000000", photo_url: "owner/keluhan/a.jpg", notes: "Catatan" }];
  const keys = completeExportColumns(rows, [{ header: "Unit", key: "unit_number" }]).map(c => c.key);
  expect(keys).toEqual(["unit_number", "penghuni_name", "phone", "photo_url", "notes"]);
  expect(exportValue(rows[0].phone)).toBe("08120000000");
});
test("identitas dan telepon catatan asli diutamakan daripada relasi", () => {
  const row = normalizeExportRow({ unit_number: "A0202", penghuni_name: "Pelapor", phone: "0800", penghuni: { full_name: "Lain", phone: "0999" }, units: { unit_number: "B0303" } });
  expect([row.unit_number, row.penghuni_name, row.phone]).toEqual(["A0202", "Pelapor", "0800"]);
});
test("relasi mengisi yang kosong tanpa mengarang nomor", () => {
  expect(normalizeExportRow({ keluhan: { penghuni_name: "Budi", phone: "0812" }, units: { unit_number: "TA0202" } }).phone).toBe("0812");
  expect(normalizeExportRow({ owner_name: "Budi", unit_number: "TA0202" }).phone).toBe("");
});
test("seluruh foto, bukti, dokumen, video, dan beberapa link dicatat", () => {
  const docs = documentationEntries({ photo_url: "https://example.test/a.jpg; https://example.test/b.mp4", ktp_photo_url: "a/ktp.jpg", payment_proof_url: "a/proof.pdf", keluhan: { photo_url: "a/complaint.jpg" }, phone: "0812" });
  expect(docs.map(d => d.source)).toEqual(["https://example.test/a.jpg", "https://example.test/b.mp4", "a/ktp.jpg", "a/proof.pdf", "a/complaint.jpg"]);
});
test("pengecualian kolom yang diminta tetap dipertahankan tanpa kehilangan foto", () => {
  const cols = completeExportColumns([{ status: "active", photo_url: "a.jpg" }], [], ["status"]);
  expect(cols.map(c => c.key)).toEqual(["photo_url"]);
});
test("seluruh 1565 baris diambil walaupun server mengembalikan halaman pendek", async () => {
  const rows = Array.from({ length: 1565 }, (_, id) => ({ id, phone: `08${id}` }));
  let start = 0;
  const query: any = { order() { return this; }, range(from: number) { start = from; return this; }, async abortSignal() { return { data: rows.slice(start, start + 137), error: null }; } };
  const result = await fetchAllRows(query);
  expect(result.data).toEqual(rows);
});
test("kegagalan halaman menghentikan ekspor, bukan menghasilkan file sebagian", async () => {
  let start = 0;
  const query: any = { order() { return this; }, range(from: number) { start = from; return this; }, async abortSignal() { return start === 0 ? { data: [{ id: 1 }], error: null } : { data: null, error: { message: "Koneksi terputus" } }; } };
  await expect(fetchAllRows(query)).rejects.toMatchObject({ message: "Koneksi terputus" });
});

test("telepon unit diisi hanya jika nama dan unit sama serta tidak ambigu", () => {
  const contacts = [{ unit_number: "A0202", full_name: "Budi", phone: "0812", source: "Pemutakhiran Data" }];
  expect(matchingContact({ unit_number: "TA0202", penghuni_name: "BUDI" }, contacts)?.phone).toBe("0812");
  expect(matchingContact({ unit_number: "TA0202", penghuni_name: "Lain" }, contacts)).toBeNull();
  expect(matchingContact({ unit_number: "TA0303", penghuni_name: "Budi" }, contacts)).toBeNull();
  expect(matchingContact({ unit_number: "TA0202", penghuni_name: "Budi" }, [...contacts, { ...contacts[0], phone: "0899" }])).toBeNull();
});

test("lampiran laporan dan foto kwitansi juga dicatat", () => {
  expect(documentationEntries({ media_url: "file/media.jpg", receipt_photo_url: "file/receipt.jpg" }).map(d => d.source)).toEqual(["file/media.jpg", "file/receipt.jpg"]);
});
