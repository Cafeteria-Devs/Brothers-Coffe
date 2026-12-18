import { useEffect, useMemo, useState } from "react";
import CategoryBar from "../components/menu/CategoryBar";
import ProductCard from "../components/menu/ProductCard";
import { useCart } from "../context/CartContext";
import { getProducts } from "../services/products";
import { Product } from "../types/Product";
import { formatPriceBRL, getProductCategory, MenuCategory } from "../utils/productHelpers";
import "../../styles/cardapio.css";
import "../../styles/media/mobile.css";
import "../../styles/media/tablet.css";

const Products = () => {
  const [data, setData] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedCategory, setSelectedCategory] = useState<MenuCategory>("Todos");
  const { addItem, totalItems, totalPrice, openCart } = useCart();

  useEffect(() => {
    const fetchData = async () => {
      try {
        const products = await getProducts();
        setData(Array.isArray(products) ? products : []);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  const filteredProducts = useMemo(() => {
    if (selectedCategory === "Todos") {
      return data;
    }
    return data.filter((product) => getProductCategory(product) === selectedCategory);
  }, [data, selectedCategory]);

  return (
    <main className="cardapio-page">
      <section className="cardapio-section">
        <header className="cardapio-header">
          <span className="cardapio-kicker">Seleção Artesanal</span>
          <h1 className="cardapio-title">Nosso Cardápio</h1>
          <p className="cardapio-subtitle">
            Bebidas clássicas, receitas especiais e sobremesas preparadas para acompanhar o seu momento.
          </p>
        </header>

        <CategoryBar
          selectedCategory={selectedCategory}
          onSelectCategory={setSelectedCategory}
        />

        {loading ? (
          <div className="cardapio-status" role="status">
            Carregando cardápio...
          </div>
        ) : filteredProducts.length === 0 ? (
          <div className="cardapio-status">
            Nenhum produto encontrado nesta categoria no momento.
          </div>
        ) : (
          <div className="cardapio-grid">
            {filteredProducts.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                onAddToCart={addItem}
              />
            ))}
          </div>
        )}
      </section>

      {totalItems > 0 && (
        <div className="cardapio-cart-bar" role="status" aria-live="polite">
          <span className="cardapio-cart-bar-info">
            <strong>{totalItems}</strong> {totalItems === 1 ? "item" : "itens"} •{" "}
            <strong>{formatPriceBRL(totalPrice)}</strong>
          </span>
          <button
            type="button"
            className="cardapio-cart-bar-btn"
            onClick={openCart}
          >
            Ver Carrinho
          </button>
        </div>
      )}
    </main>
  );
};

export default Products;
