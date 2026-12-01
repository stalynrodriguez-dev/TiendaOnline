
import { useState } from "react";
import {
  ShoppingBag,
  Store,
  Menu,
  X,
} from "lucide-react";

interface HeaderProps {
  cartCount: number;
  onCartClick: () => void;
  onHomeClick: () => void;
  onAdminClick: () => void;
}

export function Header({
  cartCount,
  onCartClick,
  onHomeClick,
  onAdminClick,
}: HeaderProps) {
  const [menuOpen, setMenuOpen] = useState(false);

  function handleNavigation() {
    onHomeClick();
    setMenuOpen(false);
  }

  return (
    <header className="site-header">
      <a
        className="brand"
        href="#inicio"
        onClick={handleNavigation}
        aria-label="Inicio de la tienda"
      >
        <span className="brand-icon">
          <Store size={21} />
        </span>

        <span>
          TIENDA<span className="brand-accent"> ONLINE</span>
        </span>
      </a>

      <nav
        id="mobile-navigation"
        className={`main-nav ${menuOpen ? "mobile-open" : ""}`}
        aria-label="Navegación principal"
      >
        <a href="#inicio" onClick={handleNavigation}>
          Inicio
        </a>

        <a href="#catalogo" onClick={handleNavigation}>
          Catálogo
        </a>

        <a
        href="#administrar"
        onClick={() => {
          onAdminClick();
          setMenuOpen(false);
        }}
        >
        Administrar
        </a>

        <a
          href="#contacto"
          onClick={() => setMenuOpen(false)}
        >
          Contacto
        </a>
      </nav>

      <div className="header-actions">
        <button
          className="menu-toggle"
          type="button"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label={menuOpen ? "Cerrar menú" : "Abrir menú"}
          aria-expanded={menuOpen}
          aria-controls="mobile-navigation"
        >
          {menuOpen ? (
            <X size={22} />
          ) : (
            <Menu size={22} />
          )}
        </button>

        <button
          className="cart-button"
          type="button"
          onClick={() => {
            setMenuOpen(false);
            onCartClick();
          }}
          aria-label={`Carrito, ${cartCount} productos`}
        >
          <ShoppingBag size={19} />
          <span>Carrito</span>
          <strong className="cart-count">
            {cartCount}
          </strong>
        </button>
      </div>
    </header>
  );
}
