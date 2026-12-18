import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useCart } from "../../context/CartContext";
import { formatPriceBRL } from "../../utils/productHelpers";
import "../../../styles/elements/cart.css";

const CartDrawer = () => {
  const {
    items,
    isOpen,
    totalItems,
    totalPrice,
    closeCart,
    updateQuantity,
    removeItem,
    clearCart,
  } = useCart();
  const navigate = useNavigate();

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") closeCart();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, closeCart]);

  if (!isOpen) return null;

  const handleCheckout = () => {
    closeCart();
    navigate("/comprar");
  };

  const handleGoToMenu = () => {
    closeCart();
    navigate("/cardapio");
  };

  return (
    <div
      className="cart-backdrop"
      role="dialog"
      aria-modal="true"
      aria-label="Carrinho de compras"
      onClick={(e) => {
        if (e.target === e.currentTarget) closeCart();
      }}
    >
      <aside className="cart-drawer">
        <header className="cart-header">
          <div>
            <h2>Seu Carrinho</h2>
            <span className="cart-header-count">
              {totalItems === 1 ? "1 item selecionado" : `${totalItems} itens selecionados`}
            </span>
          </div>
          <button
            type="button"
            className="cart-close-btn"
            onClick={closeCart}
            aria-label="Fechar carrinho"
          >
            ×
          </button>
        </header>

        <div className="cart-body">
          {items.length === 0 ? (
            <div className="cart-empty">
              <p>Seu carrinho está vazio. Explore o cardápio e escolha seus cafés favoritos!</p>
              <button
                type="button"
                className="cart-empty-btn"
                onClick={handleGoToMenu}
              >
                Ver Cardápio
              </button>
            </div>
          ) : (
            items.map(({ product, quantity }) => {
              const unitPrice = Number(product.price);
              const subtotal = (Number.isFinite(unitPrice) ? unitPrice : 0) * quantity;

              return (
                <div className="cart-item" key={product.id}>
                  <div className="cart-item-img">
                    <img src={product.image_url} alt={product.name} />
                  </div>

                  <div className="cart-item-info">
                    <div className="cart-item-top">
                      <h3 className="cart-item-name">{product.name}</h3>
                      <button
                        type="button"
                        className="cart-item-remove"
                        onClick={() => removeItem(product.id)}
                      >
                        Remover
                      </button>
                    </div>

                    <div className="cart-item-bottom">
                      <div className="cart-qty-controls">
                        <button
                          type="button"
                          onClick={() => updateQuantity(product.id, quantity - 1)}
                          aria-label={`Diminuir quantidade de ${product.name}`}
                        >
                          −
                        </button>
                        <span>{quantity}</span>
                        <button
                          type="button"
                          onClick={() => updateQuantity(product.id, quantity + 1)}
                          aria-label={`Aumentar quantidade de ${product.name}`}
                        >
                          +
                        </button>
                      </div>

                      <span className="cart-item-subtotal">
                        {formatPriceBRL(subtotal)}
                      </span>
                    </div>
                  </div>
                </div>
              );
            })
          )}
        </div>

        {items.length > 0 && (
          <footer className="cart-footer">
            <div className="cart-total-row">
              <span>Total</span>
              <strong>{formatPriceBRL(totalPrice)}</strong>
            </div>

            <div className="cart-actions-row">
              <button
                type="button"
                className="cart-clear-btn"
                onClick={clearCart}
              >
                Limpar
              </button>
              <button
                type="button"
                className="cart-checkout-btn"
                onClick={handleCheckout}
              >
                Finalizar Pedido
              </button>
            </div>
          </footer>
        )}
      </aside>
    </div>
  );
};

export default CartDrawer;
