// @ts-expect-error Bun provides the test module at test runtime.
import { expect, test } from "bun:test";
import { dashboardCounts } from "./dashboardCounts";

const counts = { total_units: 2435, active_penghuni: 1376, commercial_tenants: 0,
  access_cards: 209, total_keluhan: 2076, total_work_orders: 34, parking_subscriptions: 1650 };

test("menampilkan jumlah tersimpan termasuk nol yang benar-benar berasal dari data", () => {
  expect(dashboardCounts(counts)).toEqual({ totalUnits: 2435, activePenghuni: 1376,
    commercialTenants: 0, accessCards: 209, totalKeluhan: 2076,
    totalWorkOrders: 34, parkingSubscriptions: 1650 });
});
test("kegagalan atau hasil tidak lengkap tidak berubah menjadi semua nol", () => {
  expect(() => dashboardCounts(undefined)).toThrow();
  expect(() => dashboardCounts({ ...counts, total_keluhan: null })).toThrow();
});