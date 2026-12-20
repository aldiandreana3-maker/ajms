// @ts-expect-error Bun provides the test module at test runtime.
import { expect, test, mock } from "bun:test";

const contacts = [{ id: "contact", full_name: "Budi", unit_number: "TA0202", phone: "08123456789" }];
mock.module("@/integrations/supabase/client", () => ({ supabase: {
  from() { let from = 0; const q = { select() { return q; }, order() { return q; }, range(start: number) { from = start; return q; }, async abortSignal() { return { data: from ? [] : contacts, error: null }; } }; return q; },
} }));
const { createExportWorkbook } = await import("./exportExcel");

test("Excel memuat 1565 baris dan nomor telepon sebagai teks", async () => {
  const data = Array.from({ length: 1565 }, (_, id) => ({ id: String(id), unit_number: "TA0202", penghuni_name: "Budi", phone: "08123456789" }));
  const { workbook } = await createExportWorkbook({ filename: "test", sheetName: "Keluhan", data, columns: [{ header: "Unit", key: "unit_number" }], service: true });
  const ws = workbook.worksheets[0];
  expect(ws.rowCount).toBe(1566);
  expect(ws.getRow(1566).getCell("phone").value).toBe("08123456789");
  expect(workbook.getWorksheet("Kontak Unit").rowCount).toBe(3);
  expect((await workbook.xlsx.writeBuffer()).byteLength).toBeGreaterThan(0);
});
test("dokumen gagal tetap tercatat dan terhitung tanpa menghilangkan data", async () => {
  const originalFetch = globalThis.fetch;
  globalThis.fetch = (async () => new Response("Unavailable", { status: 404 })) as any;
  try {
    const result = await createExportWorkbook({ filename: "test", sheetName: "Data", data: [{ id: "1", unit_number: "TA0202", phone: "0812", photo_url: "https://example.invalid/locked.jpg" }], columns: [] });
    expect(result.workbook.worksheets[0].rowCount).toBe(2);
    expect(result.failedMedia).toBe(1);
    const docs = result.workbook.getWorksheet("Dokumentasi");
    expect(docs.getRow(2).getCell("source").value).toBe("https://example.invalid/locked.jpg");
    expect(docs.getRow(2).getCell("status").value).toContain("Tidak dapat dimuat");
  } finally { globalThis.fetch = originalFetch; }
});
