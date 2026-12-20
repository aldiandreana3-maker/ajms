import { exportToExcel } from "@/lib/exportExcel";
import { format } from "date-fns";

interface WaterMeterRow {
  unit_number: string;
  penghuni_name?: string | null;
  meter_start: number;
  meter_end: number;
  usage_m3: number;
  nominal: number;
  billing_month: string;
  created_at: string;
  recorded_by_name?: string | null;
  photo_start_signed?: string | null;
  photo_end_signed?: string | null;
}

export async function exportWaterMetersToExcel(rows: WaterMeterRow[]) {
  return exportToExcel({ filename: `Meteran_Air_${format(new Date(), "yyyyMMdd_HHmm")}`, sheetName: "Meteran Air", service: true,
    data: rows.map((r: any) => { const { photo_start_signed, photo_end_signed, ...row } = r; return { ...row, photo_start_url: row.photo_start_url || photo_start_signed || "", photo_end_url: row.photo_end_url || photo_end_signed || "" }; }),
    columns: [{ header: "Nomor Unit", key: "unit_number" }, { header: "Nama Penghuni", key: "penghuni_name", width: 28 }, { header: "Nomor Telepon", key: "phone", width: 22 }, { header: "Bulan Tagihan", key: "billing_month" }, { header: "Meteran Awal", key: "meter_start" }, { header: "Meteran Akhir", key: "meter_end" }, { header: "Pemakaian (m³)", key: "usage_m3" }, { header: "Nominal (Rp)", key: "nominal" }, { header: "Tanggal Input", key: "created_at", width: 25 }, { header: "Petugas", key: "recorded_by_name", width: 28 }],
  });
}
