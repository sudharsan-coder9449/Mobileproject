import { useContext } from "react";
import { CartContext } from "../context/CartContext";
import { useNavigate, Link } from "react-router-dom";
import toast from "react-hot-toast";

const Cart = () => {
  const { cart, removeFromCart } = useContext(CartContext);
  const navigate = useNavigate();

  const totalPrice = cart.reduce((total, item) => total + item.price, 0);

  const handleCheckout = () => {
    toast.success("Order placed successfully!");
  };

  return (
    <div style={{ minHeight: '100vh', background: 'var(--bg)' }}>
      {/* Header */}
      <header style={{
        background: 'rgba(8,8,8,0.95)',
        backdropFilter: 'blur(20px)',
        borderBottom: '1px solid var(--border)',
        padding: '0 32px',
        position: 'sticky',
        top: 0,
        zIndex: 100,
        height: '64px',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
      }}>
        <div style={{
          position: 'absolute',
          top: 0, left: 0, right: 0,
          height: '1px',
          background: 'linear-gradient(90deg, transparent, var(--gold), transparent)',
        }} />

        <Link to="/" style={{ textDecoration: 'none', display: 'flex', alignItems: 'center', gap: '10px' }}>
          <div style={{ width: '28px', height: '28px', border: '1px solid var(--gold)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '12px' }}>⚡</div>
          <span style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: '20px', letterSpacing: '0.12em', color: 'var(--text)' }}>
            TECH<span style={{ color: 'var(--gold)' }}>SUDHAN</span>
          </span>
        </Link>

        <Link to="/" style={{
          color: 'var(--text-dim)',
          textDecoration: 'none',
          fontSize: '10px',
          letterSpacing: '0.2em',
          textTransform: 'uppercase',
        }}>
          ← Continue Shopping
        </Link>
      </header>

      <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '60px 32px' }}>
        {/* Title */}
        <div style={{ borderLeft: '3px solid var(--gold)', paddingLeft: '20px', marginBottom: '48px' }}>
          <p style={{ fontSize: '9px', letterSpacing: '0.3em', color: 'var(--gold)', textTransform: 'uppercase', marginBottom: '6px' }}>Your</p>
          <h1 style={{ fontFamily: "'Playfair Display', serif", fontSize: '32px', fontWeight: '400', color: 'var(--text)' }}>
            Shopping Cart
            <span style={{
              marginLeft: '16px',
              fontSize: '13px',
              fontFamily: "'DM Mono', monospace",
              color: 'var(--text-dim)',
              fontWeight: '400',
            }}>
              [{cart.length} {cart.length === 1 ? 'item' : 'items'}]
            </span>
          </h1>
        </div>

        {cart.length === 0 ? (
          <div style={{ textAlign: 'center', padding: '80px 0' }}>
            <p style={{ fontSize: '60px', marginBottom: '24px', opacity: 0.2 }}>◎</p>
            <p style={{ fontFamily: "'Playfair Display', serif", fontSize: '24px', color: 'var(--text-dim)', marginBottom: '12px' }}>Your cart is empty</p>
            <p style={{ fontSize: '11px', color: 'var(--text-dim)', marginBottom: '32px', letterSpacing: '0.05em' }}>Browse our premium collection</p>
            <button
              onClick={() => navigate("/")}
              style={{
                background: 'var(--gold)',
                color: '#000',
                border: 'none',
                padding: '12px 32px',
                fontSize: '10px',
                letterSpacing: '0.3em',
                textTransform: 'uppercase',
                cursor: 'pointer',
                fontFamily: "'DM Mono', monospace",
              }}
            >
              Start Shopping
            </button>
          </div>
        ) : (
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 360px', gap: '40px', alignItems: 'start' }}>
            {/* Items */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1px', border: '1px solid var(--border)' }}>
              {cart.map((item, index) => (
                <div
                  key={item.id}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '24px',
                    padding: '20px',
                    background: index % 2 === 0 ? 'var(--bg-card)' : 'var(--bg-card2)',
                    borderBottom: '1px solid var(--border)',
                  }}
                >
                  {/* Image */}
                  <div style={{
                    width: '80px',
                    height: '80px',
                    background: '#111',
                    border: '1px solid var(--border)',
                    flexShrink: 0,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                  }}>
                    <img
                      src={item.image}
                      alt={item.name}
                      style={{ width: '100%', height: '100%', objectFit: 'contain', padding: '8px' }}
                    />
                  </div>

                  {/* Info */}
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <h3 style={{
                      fontFamily: "'Playfair Display', serif",
                      fontSize: '15px',
                      fontWeight: '400',
                      color: 'var(--text)',
                      marginBottom: '4px',
                      overflow: 'hidden',
                      textOverflow: 'ellipsis',
                      whiteSpace: 'nowrap',
                    }}>
                      {item.name}
                    </h3>
                    <p style={{ fontSize: '10px', color: 'var(--text-dim)', marginBottom: '4px', letterSpacing: '0.05em' }}>{item.specs}</p>
                    <p style={{ fontSize: '9px', color: 'var(--gold)', letterSpacing: '0.15em', textTransform: 'uppercase' }}>{item.brand}</p>
                  </div>

                  {/* Price + Remove */}
                  <div style={{ textAlign: 'right', flexShrink: 0 }}>
                    <p style={{
                      fontFamily: "'Bebas Neue', sans-serif",
                      fontSize: '22px',
                      color: 'var(--gold)',
                      letterSpacing: '0.05em',
                      marginBottom: '8px',
                    }}>
                      ₹{item.price.toLocaleString()}
                    </p>
                    <button
                      onClick={() => {
                        removeFromCart(item.id);
                        toast.success("Removed from cart");
                      }}
                      style={{
                        background: 'none',
                        border: 'none',
                        color: 'var(--text-dim)',
                        fontSize: '9px',
                        letterSpacing: '0.2em',
                        textTransform: 'uppercase',
                        cursor: 'pointer',
                        fontFamily: "'DM Mono', monospace",
                        transition: 'color 0.2s',
                      }}
                      onMouseEnter={e => e.target.style.color = 'var(--red)'}
                      onMouseLeave={e => e.target.style.color = 'var(--text-dim)'}
                    >
                      Remove
                    </button>
                  </div>
                </div>
              ))}
            </div>

            {/* Order Summary */}
            <div style={{
              background: 'var(--bg-card)',
              border: '1px solid var(--border)',
              borderTop: '1px solid var(--gold)',
              padding: '32px',
              position: 'sticky',
              top: '80px',
            }}>
              <div style={{ position: 'absolute', top: -1, right: -1, width: '20px', height: '20px', borderTop: '2px solid var(--gold)', borderRight: '2px solid var(--gold)' }} />

              <h3 style={{
                fontFamily: "'Playfair Display', serif",
                fontSize: '18px',
                fontWeight: '400',
                color: 'var(--text)',
                marginBottom: '28px',
              }}>
                Order Summary
              </h3>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '14px', marginBottom: '24px' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '11px', color: 'var(--text-dim)', letterSpacing: '0.05em' }}>
                  <span>Subtotal</span>
                  <span>₹{totalPrice.toLocaleString()}</span>
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '11px', letterSpacing: '0.05em' }}>
                  <span style={{ color: 'var(--text-dim)' }}>Shipping</span>
                  <span style={{ color: '#4ade80' }}>Free</span>
                </div>

                <div style={{ height: '1px', background: 'linear-gradient(90deg, var(--gold-dim), transparent)' }} />

                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline' }}>
                  <span style={{ fontSize: '10px', letterSpacing: '0.2em', textTransform: 'uppercase', color: 'var(--text-dim)' }}>Total</span>
                  <span style={{
                    fontFamily: "'Bebas Neue', sans-serif",
                    fontSize: '32px',
                    color: 'var(--gold)',
                    letterSpacing: '0.05em',
                  }}>
                    ₹{totalPrice.toLocaleString()}
                  </span>
                </div>
              </div>

              <button
                onClick={handleCheckout}
                style={{
                  width: '100%',
                  padding: '14px',
                  background: 'var(--gold)',
                  color: '#000',
                  border: 'none',
                  fontSize: '10px',
                  letterSpacing: '0.3em',
                  textTransform: 'uppercase',
                  fontFamily: "'DM Mono', monospace",
                  fontWeight: '500',
                  cursor: 'pointer',
                  marginBottom: '12px',
                  transition: 'opacity 0.2s',
                }}
                onMouseEnter={e => e.target.style.opacity = '0.85'}
                onMouseLeave={e => e.target.style.opacity = '1'}
              >
                Proceed to Checkout
              </button>

              <p style={{ textAlign: 'center', fontSize: '9px', color: 'var(--text-dim)', letterSpacing: '0.15em' }}>
                🔒 Secure payment guaranteed
              </p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Cart;