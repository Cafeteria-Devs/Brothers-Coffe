-- Enable Row Level Security on logs_pedidos table
ALTER TABLE public.logs_pedidos ENABLE ROW LEVEL SECURITY;

-- Policy to allow authenticated users to read their own orders
CREATE POLICY "Users can view their own orders" ON public.logs_pedidos
    FOR SELECT USING (auth.uid() IS NOT NULL);

-- Policy to allow authenticated users to insert orders
CREATE POLICY "Users can insert their own orders" ON public.logs_pedidos
    FOR INSERT WITH CHECK (auth.uid() IS NOT NULL);

-- Policy to allow authenticated users to update their own orders
CREATE POLICY "Users can update their own orders" ON public.logs_pedidos
    FOR UPDATE USING (auth.uid() IS NOT NULL);

-- Policy to allow authenticated users to delete their own orders
CREATE POLICY "Users can delete their own orders" ON public.logs_pedidos
    FOR DELETE USING (auth.uid() IS NOT NULL);