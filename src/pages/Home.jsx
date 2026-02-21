import { useState } from "react";
import Header from "../components/Header";
import Banner from "../components/Banner";
import ProductCard from "../components/ProductCard";
import products from "../data/products";

const Home = ({ onLogout }) => {
  const [searchText, setSearchText] = useState("");
  const [sortOrder, setSortOrder] = useState("");
  const [selectedMobiles, setSelectedMobiles] = useState("all");
  const [selectedGadgets, setSelectedGadgets] = useState("all");

  const filtered = products
    .filter(p => p.name.toLowerCase().includes(searchText.toLowerCase()))
    .filter(p => selectedMobiles === "all" || p.brand === selectedMobiles)
    .filter(p => selectedGadgets === "all" || p.category === selectedGadgets)
    .sort((a, b) => {
      if (sortOrder === "low") return a.price - b.price;
      if (sortOrder === "high") return b.price - a.price;
      return 0;
    });

  return (
    <div style={{ minHeight: '100vh', background: 'var(--bg)' }}>
      <Header onLogout={onLogout} />
      <Banner
        searchText={searchText}
        setSearchText={setSearchText}
        sortOrder={sortOrder}
        setSortOrder={setSortOrder}
        selectedMobiles={selectedMobiles}
        setSelectedMobiles={setSelectedMobiles}
        selectedGadgets={selectedGadgets}
        setSelectedGadgets={setSelectedGadgets}
      />

      <div style={{ maxWidth: '1400px', margin: '0 auto', padding: '40px 32px' }}>
        {/* Page title */}
        <div style={{ marginBottom: '40px', borderLeft: '3px solid var(--gold)', paddingLeft: '20px' }}>
          <p style={{ fontSize: '10px', letterSpacing: '0.3em', color: 'var(--gold)', textTransform: 'uppercase', marginBottom: '6px' }}>
            Catalogue
          </p>
          <h1 style={{
            fontFamily: "'Playfair Display', serif",
            fontSize: '32px',
            fontWeight: '400',
            color: 'var(--text)',
          }}>
            Premium Collection
          </h1>
          <p style={{ fontSize: '11px', color: 'var(--text-dim)', marginTop: '8px', letterSpacing: '0.05em' }}>
            {filtered.length} products found
          </p>
        </div>

        {/* Grid */}
        {filtered.length === 0 ? (
          <div style={{ textAlign: 'center', padding: '80px 0' }}>
            <p style={{ fontFamily: "'Playfair Display', serif", fontSize: '24px', color: 'var(--text-dim)' }}>
              No products found
            </p>
            <p style={{ fontSize: '11px', color: 'var(--text-dim)', marginTop: '8px' }}>
              Try adjusting your search or filters
            </p>
          </div>
        ) : (
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fill, minmax(240px, 1fr))',
            gap: '1px',
            border: '1px solid var(--border)',
          }}>
            {filtered.map(p => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default Home;