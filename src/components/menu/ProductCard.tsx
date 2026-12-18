import { useState } from "react";
import { Product } from "../../types/Product";
import { formatPriceBRL, getProductCategory } from "../../utils/productHelpers";

interface ProductCardProps {
  product: Product;
  onAddToCart: (product: Product) => void;
}

const ProductCard = ({ product, onAddToCart }: ProductCardProps) => {
  const [justAdded, setJustAdded] = useState(false);
  const category = getProductCategory(product);
  const formattedPrice = formatPriceBRL(product.price);

  const handleClick = () => {
    onAddToCart(product);
    setJustAdded(true);
    window.setTimeout(() => setJustAdded(false), 1200);
  };

  return (
    <article className="menu-card">
      <div className="menu-card-media">
        <span className="menu-card-badge">{category}</span>
        <img
          src={product.image_url}
          alt={product.name}
          loading="lazy"
        />
      </div>

      <div className="menu-card-body">
        <div className="menu-card-text">
          <h2 className="menu-card-title">{product.name}</h2>
          <p className="menu-card-desc">
            {product.description || "Preparo artesanal selecionado da casa."}
          </p>
        </div>

        <div className="menu-card-footer">
          <div className="menu-card-price-group">
            <span className="menu-card-price-label">A partir de</span>
            <strong className="menu-card-price">{formattedPrice}</strong>
          </div>

          <button
            type="button"
            className={`menu-card-btn ${justAdded ? "added" : ""}`}
            onClick={handleClick}
            aria-label={`Adicionar ${product.name} ao carrinho`}
          >
            <span className="menu-card-btn-icon" aria-hidden="true">
              {justAdded ? "✓" : "+"}
            </span>
            <span>{justAdded ? "Adicionado" : "Adicionar"}</span>
          </button>
        </div>
      </div>
    </article>
  );
};

export default ProductCard;
