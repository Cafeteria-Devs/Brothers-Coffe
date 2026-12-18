-- Migration: Restrict logs_pedidos INSERT to authenticated users matching their email
DROP POLICY IF EXISTS "logs_pedidos anon insert" ON public.logs_pedidos;
DROP POLICY IF EXISTS "Users can insert orders" ON public.logs_pedidos;
DROP POLICY IF EXISTS "Authenticated users can insert own orders" ON public.logs_pedidos;

CREATE POLICY "Authenticated users can insert own orders" ON public.logs_pedidos
  FOR INSERT
  TO authenticated
  WITH CHECK (
    (select auth.uid()) IS NOT NULL
    AND "user" = ((select auth.jwt()) ->> 'email')
  );
