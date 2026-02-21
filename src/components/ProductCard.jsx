import { useNavigate } from "react-router-dom";
import { useContext, useState } from "react";
import { CartContext } from "../context/CartContext";
import toast from "react-hot-toast";

const ProductCard = ({ product }) => {
  const navigate = useNavigate();
  const { addToCart } = useContext(CartContext);
  const [hovered, setHovered] = useState(false);

  const handleAddToCart = (e) => {
    e.stopPropagation();
    addToCart(product);
    toast.success(`${product.name} added to cart!`);
  };

  return (
    <div
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        background: hovered ? 'var(--bg-card2)' : 'var(--bg-card)',
        border: `1px solid ${hovered ? 'var(--gold-dim)' : 'var(--border)'}`,
        borderTop: `1px solid ${hovered ? 'var(--gold)' : 'var(--border)'}`,
        transition: 'all 0.3s ease',
        cursor: 'pointer',
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      {/* Top-right corner accent */}
      <div style={{
        position: 'absolute',
        top: 0, right: 0,
        width: '20px', height: '20px',
        borderTop: `2px solid ${hovered ? 'var(--gold)' : 'var(--border)'}`,
        borderRight: `2px solid ${hovered ? 'var(--gold)' : 'var(--border)'}`,
        transition: 'border-color 0.3s',
        zIndex: 2,
      }} />

      {/* Image */}
      <div
        onClick={() => navigate(`/product/${product.id}`)}
        style={{
          position: 'relative',
          paddingTop: '100%',
          background: '#111',
          overflow: 'hidden',
        }}
      >
        <img
          src={product.image}
          alt={product.name}
          style={{
            position: 'absolute',
            top: 0, left: 0,
            width: '100%', height: '100%',
            objectFit: 'contain',
            padding: '20px',
            transform: hovered ? 'scale(1.08)' : 'scale(1)',
            transition: 'transform 0.5s ease',
            filter: hovered ? 'brightness(1.05)' : 'brightness(0.9)',
          }}
        />

        {/* Brand tag */}
        <div style={{
          position: 'absolute',
          bottom: '12px',
          left: '12px',
          background: 'rgba(0,0,0,0.8)',
          border: '1px solid var(--border)',
          padding: '3px 10px',
          fontSize: '9px',
          letterSpacing: '0.2em',
          color: 'var(--gold)',
          fontFamily: "'DM Mono', monospace",
          textTransform: 'uppercase',
        }}>
          {product.brand}
        </div>
      </div>

      {/* Content */}
      <div style={{ padding: '20px' }}>
        <h3 style={{
          fontFamily: "'Playfair Display', serif",
          fontSize: '15px',
          fontWeight: '400',
          color: 'var(--text)',
          marginBottom: '6px',
          lineHeight: '1.3',
          overflow: 'hidden',
          textOverflow: 'ellipsis',
          whiteSpace: 'nowrap',
        }}>
          {product.name}
        </h3>

        <p style={{
          fontSize: '10px',
          color: 'var(--text-dim)',
          marginBottom: '16px',
          overflow: 'hidden',
          textOverflow: 'ellipsis',
          whiteSpace: 'nowrap',
          letterSpacing: '0.05em',
        }}>
          {product.specs}
        </p>

        {/* Divider */}
        <div style={{
          height: '1px',
          background: hovered
            ? 'linear-gradient(90deg, var(--gold-dim), transparent)'
            : 'var(--border)',
          marginBottom: '16px',
          transition: 'background 0.3s',
        }} />

        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <span style={{
            fontFamily: "'Bebas Neue', sans-serif",
            fontSize: '22px',
            letterSpacing: '0.05em',
            color: hovered ? 'var(--gold)' : 'var(--text)',
            transition: 'color 0.3s',
          }}>
            ₹{product.price.toLocaleString()}
          </span>

          <button
            onClick={handleAddToCart}
            style={{
              background: hovered ? 'var(--gold)' : 'transparent',
              border: '1px solid var(--gold-dim)',
              color: hovered ? '#000' : 'var(--gold)',
              padding: '7px 14px',
              fontSize: '10px',
              letterSpacing: '0.15em',
              textTransform: 'uppercase',
              cursor: 'pointer',
              fontFamily: "'DM Mono', monospace",
              transition: 'all 0.25s',
            }}
          >
            + Add
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;