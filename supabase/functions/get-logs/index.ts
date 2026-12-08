// Setup type definitions for built-in Supabase Runtime APIs
import "jsr:@supabase/functions-js/edge-runtime.d.ts";
import { createClient } from "npm:@supabase/supabase-js@2";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
};

export const supabase = createClient(
  Deno.env.get("SUPABASE_URL")!,
  Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!
);

async function requireAdmin(req: Request): Promise<Response | null> {
  const authHeader = req.headers.get("Authorization");
  if (!authHeader || !authHeader.startsWith("Bearer ")) {
    return new Response(JSON.stringify({ error: "Não autorizado" }), {
      status: 401,
      headers: { ...corsHeaders, "Content-Type": "application/json" },
    });
  }

  const token = authHeader.replace("Bearer ", "").trim();
  const { data: { user }, error: authError } = await supabase.auth.getUser(token);

  if (authError || !user) {
    return new Response(JSON.stringify({ error: "Sessão inválida" }), {
      status: 401,
      headers: { ...corsHeaders, "Content-Type": "application/json" },
    });
  }

  const { data: profile, error: profileError } = await supabase
    .from("profiles")
    .select("role")
    .eq("user_id", user.id)
    .maybeSingle();

  if (profileError || profile?.role !== "admin") {
    return new Response(JSON.stringify({ error: "Acesso restrito a administradores" }), {
      status: 403,
      headers: { ...corsHeaders, "Content-Type": "application/json" },
    });
  }

  return null;
}

async function getLogs(): Promise<Response> {
  try {
    const { data: recentLogs, error: recentError } = await supabase
      .from("logs_pedidos")
      .select("id, user, product_id, created_at")
      .order("created_at", { ascending: false })
      .limit(5);

    if (recentError) throw recentError;

    const { data: allLogs, error: allError } = await supabase
      .from("logs_pedidos")
      .select("id, user, product_id");

    if (allError) throw allError;

    const { data: products, error: productsError } = await supabase
      .from("products")
      .select("*");

    if (productsError) throw productsError;

    // Format recent orders
    const formattedOrders = (recentLogs || []).map((order: any) => {
      const product = (products || []).find((p: any) => p.id === order.product_id);
      const price = product?.price ?? 0;
      return {
        id: `#${String(order.id).padStart(3, "0")}`,
        client: order.user || "Usuário desconhecido",
        product: product?.name || "Produto desconhecido",
        value: `R$ ${price.toFixed(2).replace(".", ",")}`,
        status: "processando",
      };
    });

    // Calculate stats
    const orderCount = allLogs?.length ?? 0;
    const uniqueCustomers = new Set(
      (allLogs || [])
        .map((order: any) => order.user)
        .filter(Boolean)
    ).size;

    const totalRevenue = (allLogs || []).reduce((sum: number, order: any) => {
      const product = (products || []).find((p: any) => p.id === order.product_id);
      return sum + (product?.price ?? 0);
    }, 0);

    const averageTicket = orderCount > 0 ? totalRevenue / orderCount : 0;

    // Calculate top products
    const productSales = (products || []).map((product: any) => ({
      name: product.name,
      sales: 0,
      revenue: 0,
    }));

    (allLogs || []).forEach((order: any) => {
      const product = (products || []).find((p: any) => p.id === order.product_id);
      if (!product) return;
      const existing = productSales.find((item: any) => item.name === product.name);
      if (existing) {
        existing.sales += 1;
        existing.revenue += product.price ?? 0;
      }
    });

    const topProducts = productSales
      .sort((a: any, b: any) => b.sales - a.sales)
      .slice(0, 4)
      .map((item: any) => ({
        name: item.name,
        sales: item.sales,
        revenue: `R$ ${item.revenue.toFixed(2).replace(".", ",")}`,
      }));

    const stats = [
      {
        label: "Receita",
        value: `R$ ${totalRevenue.toFixed(2).replace(".", ",")}`,
        change: orderCount ? "+0%" : "-",
        icon: "📈",
      },
      {
        label: "Pedidos",
        value: `${orderCount}`,
        change: "+0",
        icon: "🛒",
      },
      {
        label: "Clientes",
        value: `${uniqueCustomers}`,
        change: "+0",
        icon: "👥",
      },
      {
        label: "Ticket médio",
        value: `R$ ${averageTicket.toFixed(2).replace(".", ",")}`,
        change: "+0",
        icon: "⭐",
      },
    ];

    return new Response(
      JSON.stringify({
        recentOrders: formattedOrders,
        stats,
        topProducts,
      }),
      { status: 200, headers: { ...corsHeaders, "Content-Type": "application/json" } }
    );
  } catch (error: any) {
    return new Response(JSON.stringify({ error: error.message }), {
      status: error.code || 400,
      headers: { ...corsHeaders, "Content-Type": "application/json" },
    });
  }
}

Deno.serve(async (req) => {
  const method = req.method;

  if (method === "OPTIONS") {
    return new Response("ok", { headers: corsHeaders });
  }

  try {
    const authErrorResponse = await requireAdmin(req);
    if (authErrorResponse) return authErrorResponse;

    switch (method) {
      case "GET":
        return await getLogs();

      default:
        return new Response("Erro na requisição", { status: 405, headers: corsHeaders });
    }
  } catch (_error: any) {
    return new Response(JSON.stringify({ error: "Erro no servidor" }), {
      status: 500,
      headers: { ...corsHeaders, "Content-Type": "application/json" },
    });
  }
});
