CREATE OR REPLACE FUNCTION public.public_dashboard_counts()
RETURNS TABLE(total_units bigint, active_penghuni bigint, commercial_tenants bigint, access_cards bigint, total_keluhan bigint, total_work_orders bigint, parking_subscriptions bigint)
LANGUAGE sql STABLE SECURITY DEFINER SET search_path = public
AS $$
 SELECT
 (SELECT count(*) FROM public.units),
 (SELECT count(*) FROM (
   SELECT upper(btrim(unit_number)) AS unit_number FROM public.parking_subscriptions WHERE is_active = true
   UNION SELECT upper(btrim(unit_number)) FROM public.access_cards
   UNION SELECT upper(btrim(unit_number)) FROM public.work_orders
   UNION SELECT upper(btrim(unit_number)) FROM public.keluhan
   UNION SELECT upper(btrim(u.unit_number)) FROM public.commercial_tenants c JOIN public.units u ON u.id=c.unit_id WHERE c.is_active=true
 ) occupied WHERE unit_number IS NOT NULL AND unit_number <> ''),
 (SELECT count(*) FROM public.commercial_tenants WHERE is_active=true),
 (SELECT count(*) FROM public.access_cards WHERE status='active'),
 (SELECT count(*) FROM public.keluhan),
 (SELECT count(*) FROM public.work_orders),
 (SELECT count(*) FROM public.parking_subscriptions WHERE is_active=true);
$$;
REVOKE ALL ON FUNCTION public.public_dashboard_counts() FROM PUBLIC;
GRANT EXECUTE ON FUNCTION public.public_dashboard_counts() TO anon, authenticated, service_role;
COMMENT ON FUNCTION public.public_dashboard_counts() IS 'Public aggregate-only dashboard counts. No record identifiers or personal fields are returned; operational table RLS remains unchanged.';