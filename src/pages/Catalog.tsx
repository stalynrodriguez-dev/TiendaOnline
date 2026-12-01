import { useMemo, useState } from "react";
import { Search, SlidersHorizontal } from "lucide-react";

import type { Product } from "../types/product";
import { ProductCard } from "../components/ProductCard";

interface CatalogProps {
  products: Product[];
  onAdd: (product: Product) => void;
}

export function Catalog({ products, onAdd }: CatalogProps) {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("Todos");

  const categories = ["Todos", ...Array.from(new Set(products.map((p) => p.category)))];

  const filteredProducts = useMemo(() => {
    const term = search.trim().toLowerCase();
    return products.filter((product) => {
      const matchesCategory = category === "Todos" || product.category === category;
      const matchesSearch =
        product.name.toLowerCase().includes(term) ||
        product.description.toLowerCase().includes(term);
      return matchesCategory && matchesSearch;
    });
  }, [search, category]);

  return (
    <>
      <section className="hero" id="inicio">
        <div className="hero-content">
          <span className="eyebrow">UNA TIENDA, MUCHAS POSIBILIDADES</span>
          <h1>Encuentra eso que<br /><span>estabas buscando.</span></h1>
          <p>Explora artículos para tu día a día, tu hogar y tu espacio de trabajo.</p>
          <a className="hero-link" href="#catalogo">Explorar productos <span>→</span></a>
        </div>
        <div className="hero-decoration" aria-hidden="true">
          <div className="hero-orbit orbit-one" />
          <div className="hero-orbit orbit-two" />
          <div className="hero-note">Descubre<br />algo nuevo.</div>
        </div>
      </section>

      <section className="catalog-section" id="catalogo">
        <div className="section-heading">
          <div>
            <span className="eyebrow">NUESTRO CATÁLOGO</span>
            <h2>Productos destacados</h2>
            <p>Una selección de artículos para comenzar.</p>
          </div>
          <span className="result-count">{filteredProducts.length} productos</span>
        </div>

        <div className="catalog-tools">
          <label className="search-box">
            <Search size={18} />
            <input
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              placeholder="Buscar productos..."
              aria-label="Buscar productos"
            />
          </label>
          <label className="category-select">
            <SlidersHorizontal size={17} />
            <select value={category} onChange={(event) => setCategory(event.target.value)} aria-label="Filtrar por categoría">
              {categories.map((item) => <option key={item} value={item}>{item}</option>)}
            </select>
          </label>
        </div>

        {filteredProducts.length > 0 ? (
          <div className="product-grid">
            {filteredProducts.map((product) => (
              <ProductCard key={product.id} product={product} onAdd={onAdd} />
            ))}
          </div>
        ) : (
          <div className="empty-state">
            <Search size={28} />
            <h3>No encontramos productos</h3>
            <p>Prueba con otro nombre o selecciona una categoría diferente.</p>
            <button className="text-button" onClick={() => { setSearch(""); setCategory("Todos"); }}>Limpiar filtros</button>
          </div>
        )}
      </section>
    </>
  );
}
