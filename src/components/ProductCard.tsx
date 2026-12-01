import { ShoppingCart } from "lucide-react";
import type { Product } from "../types/product";

interface ProductCardProps {
  product: Product;
  onAdd: (product: Product) => void;
}

export function ProductCard({ product, onAdd }: ProductCardProps) {
  return (
    <article className="product-card">
      <div className="product-image-wrap">
        <img className="product-image" src={product.image} alt={product.name} loading="lazy" />
        {product.badge && <span className="product-badge">{product.badge}</span>}
      </div>
      <div className="product-info">
        <span className="product-category">{product.category}</span>
        <h3>{product.name}</h3>
        <p>{product.description}</p>
        <div className="product-bottom">
          <div>
            <strong className="product-price">${product.price.toFixed(2)}</strong>
            <span className="stock-label">{product.stock > 0 ? `${product.stock} disponibles` : "Agotado"}</span>
          </div>
          <button
            className="add-button"
            type="button"
            onClick={() => onAdd(product)}
            disabled={product.stock < 1}
            aria-label={`Agregar ${product.name} al carrito`}
          >
            <ShoppingCart size={17} />
            Agregar
          </button>
        </div>
      </div>
    </article>
  );
}
