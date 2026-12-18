import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import type { User } from "@supabase/supabase-js";
import supabase from "../config/supabase";
import { useCart } from "../context/CartContext";
import { getProducts } from "../services/products";
import { Product } from "../types/Product";
import { formatPriceBRL } from "../utils/productHelpers";
import "../../styles/compras.css";
import "../../styles/media/mobile.css";
import "../../styles/media/tablet.css";

const Comprar = () => {
  const { items, totalPrice, clearCart, openCart } = useCart();
  const [userName, setUserName] = useState("");
  const [houseNumber, setHouseNumber] = useState("");
  const [cep, setCep] = useState("");
  const [tel, setTel] = useState("");
  const [product, setProduct] = useState("");
  const [msg, setMsg] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [data, setData] = useState<Product[]>([]);
  const [authUser, setAuthUser] = useState<User | null>(null);
  const [authLoading, setAuthLoading] = useState(true);

  const isValidCep = (value: string) => /^\d{8}$/.test(value);
  const isValidTel = (value: string) => /^\d{10,11}$/.test(value.replace(/\s+/g, ""));
  const hasCartItems = items.length > 0;

  useEffect(() => {
    const checkSession = async () => {
      const { data: { session } } = await supabase.auth.getSession();
      setAuthUser(session?.user ?? null);
      setAuthLoading(false);
    };

    checkSession();

    const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => {
      setAuthUser(session?.user ?? null);
      setAuthLoading(false);
    });

    return () => subscription.unsubscribe();
  }, []);

  useEffect(() => {
    if (!authUser) return;
    const fetchData = async () => {
      const products = await getProducts();
      setData(Array.isArray(products) ? products : []);
    };
    fetchData();
  }, [authUser]);

  const clearForm = () => {
    setUserName("");
    setHouseNumber("");
    setCep("");
    setTel("");
    setProduct("");
  };

  const saveOrders = async (productIds: number[]) => {
    setSubmitting(true);
    try {
      const { data: { session } } = await supabase.auth.getSession();
      const userEmail = session?.user?.email;

      if (!session || !userEmail) {
        setAuthUser(null);
        setMsg("Você precisa estar logado para enviar um pedido.");
        return;
      }

      const rows = productIds.map((productId) => ({
        user: userEmail,
        product_id: productId,
      }));

      const { error } = await supabase.from("logs_pedidos").insert(rows);
      if (error) throw error;

      setMsg("Pedido enviado com sucesso! ☕ Obrigado por comprar conosco.");
      clearForm();
      if (hasCartItems) {
        clearCart();
      }
    } catch (err) {
      console.error("Erro ao salvar pedido:", err);
      setMsg("Erro ao enviar pedido. Tente novamente.");
    } finally {
      setSubmitting(false);
    }
  };

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (!authUser) {
      setMsg("Faça login para finalizar o pedido.");
      return;
    }

    if (!userName || !houseNumber || !cep || !tel || (!hasCartItems && !product)) {
      setMsg("Por favor, preencha todos os campos.");
      return;
    }

    if (!isValidCep(cep)) {
      setMsg("CEP inválido. Use apenas 8 números.");
      return;
    }

    if (!isValidTel(tel)) {
      setMsg("Telefone inválido. Use 10 ou 11 números.");
      return;
    }

    if (hasCartItems) {
      const productIds = items.flatMap((item) =>
        Array.from({ length: item.quantity }, () => item.product.id)
      );
      saveOrders(productIds);
      return;
    }

    const selectedProduct = data.find((p) => p.name === product);
    if (!selectedProduct) {
      setMsg("Produto inválido.");
      return;
    }

    saveOrders([selectedProduct.id]);
  };

  if (authLoading) {
    return (
      <main className="comprar-main">
        <section className="box-compra">
          <h1>Finalizar Pedido</h1>
          <p className="auth-gate-text">Verificando sessão...</p>
        </section>
      </main>
    );
  }

  if (!authUser) {
    return (
      <main className="comprar-main">
        <section className="box-compra auth-gate">
          <h1>Finalizar Pedido</h1>
          <p className="auth-gate-text">
            Por segurança, apenas usuários logados podem realizar pedidos.{" "}
            {hasCartItems
              ? "Seu carrinho continuará salvo enquanto você acessa sua conta."
              : "Entre na sua conta ou cadastre-se para continuar."}
          </p>

          <div className="auth-gate-actions">
            <Link to="/login" state={{ from: "/comprar" }} className="auth-gate-btn primary">
              Fazer Login
            </Link>
            <Link to="/cadastro" state={{ from: "/comprar" }} className="auth-gate-btn secondary">
              Criar Conta
            </Link>
          </div>
        </section>
      </main>
    );
  }

  return (
    <main className="comprar-main">
      <section className="box-compra">
        <h1>Finalizar Pedido</h1>
        <p className="conta-ativa-info">
          Pedido vinculado a: <strong>{authUser.email}</strong>
        </p>

        {hasCartItems && (
          <div className="resumo-carrinho">
            <div className="resumo-carrinho-header">
              <h2>Itens do Carrinho</h2>
              <button type="button" className="resumo-editar-btn" onClick={openCart}>
                Editar
              </button>
            </div>
            <ul className="resumo-lista">
              {items.map(({ product: itemProduct, quantity }) => (
                <li key={itemProduct.id}>
                  <span>
                    {quantity}x {itemProduct.name}
                  </span>
                  <strong>
                    {formatPriceBRL((Number(itemProduct.price) || 0) * quantity)}
                  </strong>
                </li>
              ))}
            </ul>
            <div className="resumo-total">
              <span>Total</span>
              <strong>{formatPriceBRL(totalPrice)}</strong>
            </div>
          </div>
        )}

        <form onSubmit={handleSubmit}>
          <div className="campo">
            <label htmlFor="userName">Nome</label>
            <input
              type="text"
              id="userName"
              placeholder="Seu nome"
              value={userName}
              onChange={(e) => setUserName(e.target.value)}
            />
          </div>

          <div className="campo">
            <label htmlFor="houseNumber">Número da casa</label>
            <input
              type="text"
              id="houseNumber"
              placeholder="Ex: 123"
              value={houseNumber}
              onChange={(e) => setHouseNumber(e.target.value)}
            />
          </div>

          <div className="campo">
            <label htmlFor="cep">CEP</label>
            <input
              type="text"
              id="cep"
              placeholder="Somente números"
              value={cep}
              onChange={(e) => setCep(e.target.value.replace(/\D/g, ""))}
              maxLength={8}
            />
          </div>

          <div className="campo">
            <label htmlFor="tel">Telefone</label>
            <input
              type="text"
              id="tel"
              placeholder="99 9 9999 9999"
              value={tel}
              onChange={(e) => setTel(e.target.value.replace(/\D/g, ""))}
              maxLength={11}
            />
          </div>

          {!hasCartItems && (
            <div className="campo">
              <label htmlFor="product">Escolha seu Café</label>
              <select
                id="product"
                value={product}
                onChange={(e) => setProduct(e.target.value)}
              >
                <option value="" disabled>
                  Selecione um produto
                </option>
                {data.map((prod) => (
                  <option key={prod.id} value={prod.name}>
                    {prod.name}
                  </option>
                ))}
              </select>
            </div>
          )}

          <button id="send" type="submit" disabled={submitting}>
            {submitting ? "Enviando..." : "Enviar Pedido"}
          </button>
          <p id="msg">{msg}</p>
        </form>
      </section>
    </main>
  );
};

export default Comprar;
