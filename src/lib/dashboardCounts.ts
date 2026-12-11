export interface DashboardStats {
  totalUnits: number;
  activePenghuni: number;
  commercialTenants: number;
  accessCards: number;
  totalKeluhan: number;
  totalWorkOrders: number;
  parkingSubscriptions: number;
}

export function dashboardCounts(row: Record<string, unknown> | undefined): DashboardStats {
  if (!row) throw new Error("Ringkasan data belum tersedia. Silakan coba lagi.");
  const count = (key: string) => {
    const value = row[key];
    if (value === null || value === undefined || value === "") {
      throw new Error("Ringkasan data belum lengkap. Silakan coba lagi.");
    }
    const number = Number(value);
    if (!Number.isSafeInteger(number) || number < 0) throw new Error("Jumlah data tidak valid.");
    return number;
  };
  return {
    totalUnits: count("total_units"), activePenghuni: count("active_penghuni"),
    commercialTenants: count("commercial_tenants"), accessCards: count("access_cards"),
    totalKeluhan: count("total_keluhan"), totalWorkOrders: count("total_work_orders"),
    parkingSubscriptions: count("parking_subscriptions"),
  };
}