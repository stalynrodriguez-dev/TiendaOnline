
import { useState, type FormEvent } from "react";
import {
  Minus,
  Plus,
  Trash2,
  ShoppingCart,
  MessageCircle,
} from "lucide-react";
import type { CartItem } from "../types/cart";

interface CartProps {
  items: CartItem[];
  onIncrease: (productId: number) => void;
  onDecrease: (productId: number) => void;
  onRemove: (productId: number) => void;
}

export function Cart({
  items,
  onIncrease,
  onDecrease,
  onRemove,
}: CartProps) {
  const [customerName, setCustomerName] = useState("");
  const [customerPhone, setCustomerPhone] = useState("");
  const [customerAddress, setCustomerAddress] = useState("");

  const total = items.reduce(
    (sum, item) => sum + item.product.price * item.quantity,
    0
  );

  function handleWhatsAppOrder(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const phone = "593991234567"; // Número de WhatsApp de ejemplo

    const details = items
      .map(
        (item) =>
          `- ${item.product.name} x ${item.quantity} = $${(
            item.product.price * item.quantity
          ).toFixed(2)}`
      )
      .join("\n");

    const message =
      `Hola, deseo realizar el siguiente pedido:\n\n` +
      `DATOS DEL CLIENTE\n` +
      `Nombre: ${customerName.trim()}\n` +
      `Teléfono: ${customerPhone.trim()}\n` +
      `Dirección: ${customerAddress.trim()}\n\n` +
      `DETALLE DEL PEDIDO\n${details}\n\n` +
      `Total: $${total.toFixed(2)}\n\n` +
      `Quisiera confirmar disponibilidad y opciones de entrega.`;

    const url =
      `https://wa.me/${phone}?text=${encodeURIComponent(message)}`;

    window.open(url, "_blank", "noopener,noreferrer");
  }

  return (
    <section className="cart-section" id="carrito">
      <div className="section-heading">
        <div>
          <span className="eyebrow">TU COMPRA</span>
          <h2>Carrito de compras</h2>
          <p>Revisa tus productos antes de continuar.</p>
        </div>
      </div>

      {items.length === 0 ? (
        <div className="empty-state">
          <ShoppingCart size={28} />
          <h3>Tu carrito está vacío</h3>
          <p>Agrega productos desde nuestro catálogo.</p>
        </div>
      ) : (
        <>
          <div className="cart-list">
            {items.map((item) => (
              <article className="cart-item" key={item.product.id}>
                <img
                  src={item.product.image}
                  alt={item.product.name}
                />

                <div className="cart-item-info">
                  <h3>{item.product.name}</h3>
                  <p>${item.product.price.toFixed(2)} por unidad</p>

                  <div className="quantity-controls">
                    <button
                      type="button"
                      onClick={() => onDecrease(item.product.id)}
                      aria-label="Disminuir cantidad"
                    >
                      <Minus size={15} />
                    </button>

                    <strong>{item.quantity}</strong>

                    <button
                      type="button"
                      onClick={() => onIncrease(item.product.id)}
                      disabled={item.quantity >= item.product.stock}
                      aria-label="Aumentar cantidad"
                    >
                      <Plus size={15} />
                    </button>
                  </div>
                </div>

                <div className="cart-item-actions">
                  <strong>
                    ${(item.product.price * item.quantity).toFixed(2)}
                  </strong>

                  <button
                    className="remove-button"
                    type="button"
                    onClick={() => onRemove(item.product.id)}
                    aria-label={`Eliminar ${item.product.name}`}
                  >
                    <Trash2 size={17} />
                  </button>
                </div>
              </article>
            ))}
          </div>

          <div className="cart-summary">
            <span>Subtotal</span>
            <strong>${total.toFixed(2)}</strong>

            <span>Total</span>
            <strong className="cart-total">
              ${total.toFixed(2)}
            </strong>

            <form
              className="customer-form"
              onSubmit={handleWhatsAppOrder}
            >
              <h3>Datos para tu pedido</h3>
              <p>Completa tus datos para continuar por WhatsApp.</p>

              <label>
                Nombre completo
                <input
                  type="text"
                  value={customerName}
                  onChange={(event) => setCustomerName(event.target.value)}
                  placeholder="Ej. Juan Pérez"
                  required
                />
              </label>

              <label>
                Teléfono de contacto
                <input
                  type="tel"
                  value={customerPhone}
                  onChange={(event) => setCustomerPhone(event.target.value)}
                  placeholder="Ej. 0991234567"
                  required
                />
              </label>

              <label>
                Dirección de entrega
                <textarea
                  value={customerAddress}
                  onChange={(event) => setCustomerAddress(event.target.value)}
                  placeholder="Ciudad, sector, calle y referencia"
                  rows={3}
                  required
                />
              </label>

              <button
                className="whatsapp-button"
                type="submit"
              >
                <MessageCircle size={19} />
                Realizar pedido por WhatsApp
              </button>
            </form>
          </div>
        </>
      )}
    </section>
  );
}
