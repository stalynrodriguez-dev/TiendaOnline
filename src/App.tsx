
import { useEffect, useState } from "react";
import { Check, ShoppingBag } from "lucide-react";

import { Header } from "./components/Header";
import { Catalog } from "./pages/Catalog";
import { Cart } from "./components/Cart";

import type { Product } from "./types/product";
import type { CartItem } from "./types/cart";

import { products as initialProducts } from "./data/products";

import { AdminProducts } from "./pages/AdminProducts";

type AppView = "catalog" | "cart" | "admin";

function App() {
  const [cartItems, setCartItems] = useState<CartItem[]>(() => {
    try {
      const savedCart = localStorage.getItem("tienda-cart");
      return savedCart ? JSON.parse(savedCart) : [];
    } catch {
      return [];
    }
  });

  const [products, setProducts] = useState<Product[]>(() => {
  try {
    const savedProducts = localStorage.getItem("tienda-products");

    return savedProducts
      ? JSON.parse(savedProducts)
      : initialProducts;
  } catch {
    return initialProducts;
  }
});

  const [notice, setNotice] = useState("");
  const [currentView, setCurrentView] = useState<AppView>("catalog");

  // Persistencia del carrito
  useEffect(() => {
    localStorage.setItem("tienda-cart", JSON.stringify(cartItems));
  }, [cartItems]);

  // Persistencia del catálogo
  useEffect(() => {
    localStorage.setItem("tienda-products", JSON.stringify(products));
  }, [products]);

  const cartCount = cartItems.reduce(
    (total, item) => total + item.quantity,
    0
  );

  function handleAdd(product: Product) {
    const existingItem = cartItems.find(
      (item) => item.product.id === product.id
    );

    if (existingItem && existingItem.quantity >= product.stock) {
      setNotice("No hay más unidades disponibles.");
      window.setTimeout(() => setNotice(""), 2600);
      return;
    }

    if (!existingItem && product.stock < 1) {
      setNotice("Este producto está agotado.");
      window.setTimeout(() => setNotice(""), 2600);
      return;
    }

    setCartItems((current) => {
      const found = current.find(
        (item) => item.product.id === product.id
      );

      if (found) {
        return current.map((item) =>
          item.product.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }

      return [...current, { product, quantity: 1 }];
    });

    setNotice(`${product.name} se agregó al carrito.`);
    window.setTimeout(() => setNotice(""), 2600);
  }

  function increaseQuantity(productId: number) {
    setCartItems((current) =>
      current.map((item) =>
        item.product.id === productId &&
        item.quantity < item.product.stock
          ? { ...item, quantity: item.quantity + 1 }
          : item
      )
    );
  }

  function decreaseQuantity(productId: number) {
    setCartItems((current) =>
      current
        .map((item) =>
          item.product.id === productId
            ? { ...item, quantity: item.quantity - 1 }
            : item
        )
        .filter((item) => item.quantity > 0)
    );
  }

  function removeItem(productId: number) {
    setCartItems((current) =>
      current.filter((item) => item.product.id !== productId)
    );
  }

function createProduct(newProduct: Omit<Product, "id">) {
  const productWithId: Product = {
    ...newProduct,
    id:
      products.length > 0
        ? Math.max(...products.map((product) => product.id)) + 1
        : 1,
  };

  setProducts((current) => [...current, productWithId]);

  setNotice(`${productWithId.name} se registró correctamente.`);
  window.setTimeout(() => setNotice(""), 2600);
}

  return (
    <div className="app-shell">
      <Header
        cartCount={cartCount}
        onCartClick={() =>
            setCurrentView((current) =>
              current === "cart" ? "catalog" : "cart"
        )
        }
  onHomeClick={() => setCurrentView("catalog")}
  onAdminClick={() => setCurrentView("admin")}
      />

      <main>
        {currentView === "cart" ? (
          <Cart
            items={cartItems}
            onIncrease={increaseQuantity}
            onDecrease={decreaseQuantity}
            onRemove={removeItem}
          />
        ) : currentView === "admin" ? (
          <AdminProducts
            products={products}
            onCreate={createProduct}
          />
        ) : (
          <Catalog
            products={products}
            onAdd={handleAdd}
          />
        )}
      </main>

      <footer className="site-footer" id="contacto">
        <div>
          <a className="brand footer-brand"
          href="#inicio"
          onClick={() => setCurrentView("catalog")}
          >
            <ShoppingBag size={19} /> TIENDA ONLINE
          </a>
          <p>Tu próxima compra comienza aquí.</p>
        </div>

        <span>
          © {new Date().getFullYear()} Tienda Online · Proyecto en desarrollo
        </span>
      </footer>

      {notice && (
        <div className="toast" role="status">
          <Check size={18} /> {notice}
        </div>
      )}
    </div>
  );
}

export default App;
