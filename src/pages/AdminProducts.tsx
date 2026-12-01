import { useState } from "react";
import type { FormEvent } from "react";
import type { Product } from "../types/product";

interface AdminProductsProps {
  products: Product[];
  onCreate: (product: Omit<Product, "id">) => void;
}

export function AdminProducts({
  products,
  onCreate,
}: AdminProductsProps) {
  const [formData, setFormData] = useState({
    name: "",
    description: "",
    price: "",
    category: "",
    image: "",
    badge: "",
    stock: "",
  });

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const newProduct = {
      name: formData.name.trim(),
      description: formData.description.trim(),
      price: Number(formData.price),
      category: formData.category.trim(),
      image: formData.image.trim(),
      badge: formData.badge.trim() || undefined,
      stock: Number(formData.stock),
    };

    onCreate(newProduct);

    setFormData({
      name: "",
      description: "",
      price: "",
      category: "",
      image: "",
      badge: "",
      stock: "",
    });
  }

  return (
    <section className="admin-page" id="administrar">
      <div className="admin-heading">
        <h1>Administración de productos</h1>
        <p>
          Registra nuevos productos y consulta los que forman parte
          de tu catálogo.
        </p>
      </div>

      <div className="admin-form-container">
        <h2>Registrar producto</h2>

        <form className="admin-form" onSubmit={handleSubmit}>
          <div className="form-group">
            <label htmlFor="product-name">Nombre del producto</label>
            <input
              id="product-name"
              type="text"
              value={formData.name}
              onChange={(event) =>
                setFormData({ ...formData, name: event.target.value })
              }
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="product-description">Descripción</label>
            <textarea
              id="product-description"
              value={formData.description}
              onChange={(event) =>
                setFormData({
                  ...formData,
                  description: event.target.value,
                })
              }
              required
            />
          </div>

          <div className="form-row">
            <div className="form-group">
              <label htmlFor="product-price">Precio (USD)</label>
              <input
                id="product-price"
                type="number"
                min="0"
                step="0.01"
                value={formData.price}
                onChange={(event) =>
                  setFormData({ ...formData, price: event.target.value })
                }
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="product-stock">Existencias</label>
              <input
                id="product-stock"
                type="number"
                min="0"
                step="1"
                value={formData.stock}
                onChange={(event) =>
                  setFormData({ ...formData, stock: event.target.value })
                }
                required
              />
            </div>
          </div>

          <div className="form-group">
            <label htmlFor="product-category">Categoría</label>
            <input
              id="product-category"
              type="text"
              value={formData.category}
              onChange={(event) =>
                setFormData({ ...formData, category: event.target.value })
              }
              placeholder="Ej. Tecnología, Hogar, Accesorios"
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="product-image">URL de la imagen</label>
            <input
              id="product-image"
              type="url"
              value={formData.image}
              onChange={(event) =>
                setFormData({ ...formData, image: event.target.value })
              }
              placeholder="https://..."
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="product-badge">Etiqueta (opcional)</label>
            <input
              id="product-badge"
              type="text"
              value={formData.badge}
              onChange={(event) =>
                setFormData({ ...formData, badge: event.target.value })
              }
              placeholder="Ej. Nuevo, Popular, Oferta"
            />
          </div>

          <button className="admin-submit-button" type="submit">
            Registrar producto
          </button>
        </form>
      </div>

      <div className="admin-list-container">
        <h2>Productos registrados ({products.length})</h2>

        {products.length === 0 ? (
          <p>Aún no hay productos registrados.</p>
        ) : (
          <div className="admin-product-list">
            {products.map((product) => (
              <article className="admin-product-item" key={product.id}>
                <img src={product.image} alt={product.name} />

                <div className="admin-product-info">
                  <h3>{product.name}</h3>
                  <p>{product.category}</p>
                  <span>
                    ${product.price.toFixed(2)} · {product.stock} disponibles
                  </span>
                </div>
              </article>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}