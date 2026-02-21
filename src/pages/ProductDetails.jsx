import { useParams, useNavigate } from "react-router-dom";
import { useContext, useState } from "react";
import products from "../data/products";
import { CartContext } from "../context/CartContext";
import toast from "react-hot-toast";

const ProductDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { addToCart } = useContext(CartContext);
  const [added, setAdded] = useState(false);

  const product = products.find(p => p.id === Number(id));

  if (!product) {
    return (
      <div style={{
        minHeight: '100vh',
        background: 'var(--bg)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        flexDirection: 'column',
        gap: '16px',
      }}>
        <p style={{ fontFamily: "'Playfair Display', serif", fontSize: '24px', color: 'var(--text)' }}>Product not found</p>
        <button
          onClick={() => navigate("/")}
          style={{
            background: 'transparent',
            border: '1px solid var(--gold)',
            color: 'var(--gold)',
            padding: '10px 24px',
            fontSize: '11px',
            letterSpacing: '0.2em',
            cursor: 'pointer',
            fontFamily: "'DM Mono', monospace",
          }}
        >
          Go Back
        </button>
      </div>
    );
  }

  const handleAddToCart = () => {
    addToCart(product);
    toast.success(`${product.name} added to cart!`);
    setAdded(true);
    setTimeout(() => setAdded(false), 2000);
  };

  return (
    <div style={{ minHeight: '100vh', background: 'var(--bg)' }}>
      {/* Header */}
      <header style={{
        background: 'rgba(8,8,8,0.95)',
        borderBottom: '1px solid var(--border)',
        padding: '0 32px',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        height: '64px',
        position: 'sticky',
        top: 0,
        zIndex: 100,
      }}>
        <div style={{
          position: 'absolute',
          top: 0, left: 0, right: 0,
          height: '1px',
          background: 'linear-gradient(90deg, transparent, var(--gold), transparent)',
        }} />

        <button
          onClick={() => navigate(-1)}
          style={{
            background: 'none',
            border: 'none',
            color: 'var(--text-dim)',
            fontSize: '11px',
            letterSpacing: '0.2em',
            textTransform: 'uppercase',
            cursor: 'pointer',
            fontFamily: "'DM Mono', monospace",
            display: 'flex',
            alignItems: 'center',
            gap: '8px',
            transition: 'color 0.2s',
          }}
          onMouseEnter={e => e.currentTarget.style.color = 'var(--gold)'}
          onMouseLeave={e => e.currentTarget.style.color = 'var(--text-dim)'}
        >
          ← Back
        </button>

        <button
          onClick={handleAddToCart}
          style={{
            background: added ? 'var(--gold)' : 'transparent',
            border: '1px solid var(--gold-dim)',
            color: added ? '#000' : 'var(--gold)',
            padding: '8px 20px',
            fontSize: '10px',
            letterSpacing: '0.2em',
            textTransform: 'uppercase',
            cursor: 'pointer',
            fontFamily: "'DM Mono', monospace",
            transition: 'all 0.3s',
          }}
        >
          {added ? '✓ Added' : '+ Add to Cart'}
        </button>
      </header>

      {/* Content */}
      <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '60px 32px' }}>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '80px', alignItems: 'start' }}>
          {/* Image */}
          <div style={{
            background: 'var(--bg-card)',
            border: '1px solid var(--border)',
            borderTop: '1px solid var(--gold-dim)',
            position: 'relative',
            padding: '40px',
          }}>
            <div style={{ position: 'absolute', top: -1, right: -1, width: '24px', height: '24px', borderTop: '2px solid var(--gold)', borderRight: '2px solid var(--gold)' }} />
            <div style={{ position: 'absolute', bottom: -1, left: -1, width: '24px', height: '24px', borderBottom: '2px solid var(--gold)', borderLeft: '2px solid var(--gold)' }} />
            <img
              src={product.image}
              alt={product.name}
              style={{
                width: '100%',
                height: '360px',
                objectFit: 'contain',
              }}
            />
          </div>

          {/* Details */}
          <div>
            {/* Brand */}
            <div style={{
              display: 'inline-block',
              border: '1px solid var(--gold-dim)',
              padding: '4px 14px',
              fontSize: '9px',
              letterSpacing: '0.3em',
              color: 'var(--gold)',
              textTransform: 'uppercase',
              marginBottom: '20px',
            }}>
              {product.brand}
            </div>

            <h1 style={{
              fontFamily: "'Playfair Display', serif",
              fontSize: '36px',
              fontWeight: '400',
              color: 'var(--text)',
              lineHeight: '1.2',
              marginBottom: '16px',
            }}>
              {product.name}
            </h1>

            <p style={{ fontSize: '12px', color: 'var(--text-dim)', letterSpacing: '0.05em', marginBottom: '40px' }}>
              {product.specs}
            </p>

            {/* Divider */}
            <div style={{ height: '1px', background: 'linear-gradient(90deg, var(--gold-dim), transparent)', marginBottom: '32px' }} />

            {/* Price */}
            <div style={{ marginBottom: '8px' }}>
              <p style={{ fontSize: '9px', letterSpacing: '0.3em', color: 'var(--text-dim)', textTransform: 'uppercase', marginBottom: '8px' }}>Price</p>
              <p style={{
                fontFamily: "'Bebas Neue', sans-serif",
                fontSize: '52px',
                color: 'var(--gold)',
                letterSpacing: '0.02em',
                lineHeight: '1',
              }}>
                ₹{product.price.toLocaleString()}
              </p>
            </div>

            <div style={{ height: '1px', background: 'var(--border)', margin: '28px 0' }} />

            {/* Category */}
            <div style={{ display: 'flex', gap: '40px', marginBottom: '40px' }}>
              <div>
                <p style={{ fontSize: '9px', letterSpacing: '0.25em', color: 'var(--text-dim)', textTransform: 'uppercase', marginBottom: '6px' }}>Category</p>
                <p style={{ fontSize: '13px', color: 'var(--text)', textTransform: 'capitalize' }}>{product.category}</p>
              </div>
              <div>
                <p style={{ fontSize: '9px', letterSpacing: '0.25em', color: 'var(--text-dim)', textTransform: 'uppercase', marginBottom: '6px' }}>Shipping</p>
                <p style={{ fontSize: '13px', color: '#4ade80' }}>Free</p>
              </div>
            </div>

            {/* Description */}
            <p style={{ fontSize: '12px', color: 'var(--text-dim)', lineHeight: '1.8', marginBottom: '40px', letterSpacing: '0.03em' }}>
              Experience the best in class technology with the {product.name}. Featuring {product.specs} and premium build quality that defines excellence.
            </p>

            {/* Add to Cart */}
            <button
              onClick={handleAddToCart}
              style={{
                width: '100%',
                padding: '16px',
                background: added ? 'var(--bg-card)' : 'var(--gold)',
                color: added ? 'var(--gold)' : '#000',
                border: '1px solid var(--gold)',
                fontSize: '11px',
                letterSpacing: '0.35em',
                textTransform: 'uppercase',
                fontFamily: "'DM Mono', monospace",
                fontWeight: '500',
                cursor: 'pointer',
                transition: 'all 0.3s',
              }}
            >
              {added ? '✓ Added to Cart' : '+ Add to Cart'}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductDetails;