import "jsr:@supabase/functions-js/edge-runtime.d.ts";
import { createClient } from "npm:@supabase/supabase-js@2";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
};

async function getProducts(): Promise<Response> {
  const supabase = createClient(
    Deno.env.get("SUPABASE_URL")!,
    Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!
  );

  try {
    const { data, error } = await supabase
      .from("products")
      .select("id, name, description, image_url, price");

    if (error) throw error;

    return new Response(JSON.stringify(data), {
      status: 200,
      headers: corsHeaders,
    });
  } catch (_error) {
    return new Response("erro ao ler produtos", {
      status: 400,
      headers: corsHeaders,
    });
  }
}

Deno.serve(async (req) => {
  const method = req.method;

  if (method === "OPTIONS") {
    return new Response("ok", { headers: corsHeaders });
  }

  try {
    switch (method) {
      case "GET":
        return await getProducts();

      default:
        return new Response("A Requisição falhou", {
          status: 405,
          headers: corsHeaders,
        });
    }
  } catch (_error) {
    return new Response("Erro desconhecido no servidor", {
      status: 500,
      headers: corsHeaders,
    });
  }
});
