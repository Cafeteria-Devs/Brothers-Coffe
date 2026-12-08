-- Migration: Enable RLS policies for logs_pedidos table
-- Created: 2026-04-05
-- Description: Add Row Level Security policies to allow authenticated users to manage orders

-- Enable Row Level Security
ALTER TABLE public.logs_pedidos ENABLE ROW LEVEL SECURITY;

-- Drop existing policies if they exist
DROP POLICY IF EXISTS "Users can view orders" ON public.logs_pedidos;
DROP POLICY IF EXISTS "Users can insert orders" ON public.logs_pedidos;
DROP POLICY IF EXISTS "Users can update orders" ON public.logs_pedidos;
DROP POLICY IF EXISTS "Users can delete orders" ON public.logs_pedidos;

-- Create new policies
CREATE POLICY "Users can view orders" ON public.logs_pedidos
    FOR SELECT USING (auth.uid() IS NOT NULL);

CREATE POLICY "Users can insert orders" ON public.logs_pedidos
    FOR INSERT WITH CHECK (auth.uid() IS NOT NULL);

CREATE POLICY "Users can update orders" ON public.logs_pedidos
    FOR UPDATE USING (auth.uid() IS NOT NULL);

CREATE POLICY "Users can delete orders" ON public.logs_pedidos
    FOR DELETE USING (auth.uid() IS NOT NULL);