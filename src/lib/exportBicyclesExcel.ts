import { exportToExcel } from "@/lib/exportExcel";

interface BicycleRow {
  code: string;
  brand: string;
  owner_name: string | null;
  unit_number: string | null;
  notes: string | null;
  photo_display_url?: string | null;
}

export async function exportBicyclesToExcel(bicycles: BicycleRow[]) {
  return exportToExcel({ filename: "Data_Sepeda", sheetName: "Data Sepeda", service: true,
    data: bicycles.map((b: any) => { const { photo_display_url, ...row } = b; return { ...row, photo_url: row.photo_url || photo_display_url || "" }; }),
    columns: [{ header: "Kode", key: "code" }, { header: "Merek Sepeda", key: "brand" }, { header: "Nama Pemilik", key: "owner_name", width: 28 }, { header: "Nomor Unit", key: "unit_number" }, { header: "Nomor Telepon", key: "phone", width: 22 }, { header: "Keterangan", key: "notes", width: 35 }],
  });
}
