-- Políticas de Segurança para Brothers Coffee
-- Execute estes comandos no SQL Editor do Supabase

-- 1. Habilitar RLS na tabela logs_pedidos
ALTER TABLE public.logs_pedidos ENABLE ROW LEVEL SECURITY;

-- 2. Política para usuários autenticados lerem pedidos
CREATE POLICY "Users can view orders" ON public.logs_pedidos
FOR SELECT USING (auth.uid() IS NOT NULL);

-- 3. Política para usuários autenticados inserirem pedidos
CREATE POLICY "Users can insert orders" ON public.logs_pedidos
FOR INSERT WITH CHECK (auth.uid() IS NOT NULL);

-- 4. Política para usuários autenticados atualizarem seus pedidos
CREATE POLICY "Users can update orders" ON public.logs_pedidos
FOR UPDATE USING (auth.uid() IS NOT NULL);

-- 5. Política para usuários autenticados deletarem seus pedidos
CREATE POLICY "Users can delete orders" ON public.logs_pedidos
FOR DELETE USING (auth.uid() IS NOT NULL);

-- Verificar se as políticas foram aplicadas
SELECT schemaname, tablename, policyname, permissive, roles, cmd, qual
FROM pg_policies
WHERE tablename = 'logs_pedidos';
