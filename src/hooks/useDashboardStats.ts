import { useQuery } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import { useAuth } from "@/contexts/AuthContext";
import { dashboardCounts, type DashboardStats } from "@/lib/dashboardCounts";
import { fetchAllRows } from "@/lib/fetchAllRows";

export function useDashboardStats() {
  const { user, role, isStaff, isLoading } = useAuth();
  return useQuery({
    queryKey: ["dashboard-stats", user?.id ?? "public", role],
    enabled: !isLoading,
    retry: 2,
    staleTime: 30_000,
    queryFn: async (): Promise<DashboardStats> => {
      // Public/global statistics return counts only, never private operational rows.
      if (!user || isStaff) {
        const { data, error } = await supabase.rpc("public_dashboard_counts");
        if (error) throw error;
        return dashboardCounts(data?.[0]);
      }

      // Residents/agents retain the existing own-record RLS semantics.
      const results = await Promise.all([
        supabase.from("units").select("id", { count: "exact", head: true }),
        supabase.from("commercial_tenants").select("id", { count: "exact", head: true }).eq("is_active", true),
        supabase.from("access_cards").select("id", { count: "exact", head: true }).eq("status", "active"),
        supabase.from("keluhan").select("id", { count: "exact", head: true }),
        supabase.from("work_orders").select("id", { count: "exact", head: true }),
        supabase.from("parking_subscriptions").select("id", { count: "exact", head: true }).eq("is_active", true),
      ]);
      for (const result of results) if (result.error) throw result.error;
      const [parking, cards, workOrders, complaints, commercial] = await Promise.all([
        fetchAllRows(supabase.from("parking_subscriptions").select("unit_number").eq("is_active", true)),
        fetchAllRows(supabase.from("access_cards").select("unit_number")),
        fetchAllRows(supabase.from("work_orders").select("unit_number")),
        fetchAllRows(supabase.from("keluhan").select("unit_number")),
        fetchAllRows(supabase.from("commercial_tenants").select("units(unit_number)").eq("is_active", true)),
      ]);
      const numbers = new Set<string>();
      for (const rows of [parking.data, cards.data, workOrders.data, complaints.data]) {
        for (const row of rows) {
          const unit = row.unit_number?.trim().toUpperCase();
          if (unit) numbers.add(unit);
        }
      }
      for (const row of commercial.data) {
        const unit = row.units?.unit_number?.trim().toUpperCase();
        if (unit) numbers.add(unit);
      }
      return dashboardCounts({
        total_units: results[0].count, active_penghuni: numbers.size,
        commercial_tenants: results[1].count, access_cards: results[2].count,
        total_keluhan: results[3].count, total_work_orders: results[4].count,
        parking_subscriptions: results[5].count,
      });
    },
  });
}
