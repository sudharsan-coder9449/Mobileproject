const AuthLayout = ({ title, children }) => {
  return (
    <div
      style={{
        minHeight: '100vh',
        background: 'var(--bg)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '24px',
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      {/* Decorative gold lines */}
      <div style={{
        position: 'absolute',
        top: 0, left: 0, right: 0,
        height: '1px',
        background: 'linear-gradient(90deg, transparent, var(--gold), transparent)',
      }} />
      <div style={{
        position: 'absolute',
        bottom: 0, left: 0, right: 0,
        height: '1px',
        background: 'linear-gradient(90deg, transparent, var(--gold), transparent)',
      }} />

      {/* Large background text */}
      <div style={{
        position: 'absolute',
        fontSize: 'clamp(80px, 20vw, 220px)',
        fontFamily: "'Bebas Neue', sans-serif",
        color: 'rgba(212,175,55,0.03)',
        letterSpacing: '-0.02em',
        userSelect: 'none',
        pointerEvents: 'none',
        top: '50%',
        left: '50%',
        transform: 'translate(-50%, -50%)',
        whiteSpace: 'nowrap',
      }}>
        TECHSUDHAN
      </div>

      <div style={{
        width: '100%',
        maxWidth: '420px',
        position: 'relative',
        zIndex: 1,
      }}>
        {/* Brand */}
        <div style={{ textAlign: 'center', marginBottom: '40px' }}>
          <div style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '10px',
            marginBottom: '8px',
          }}>
            <div style={{ width: '2px', height: '24px', background: 'var(--gold)' }} />
            <span style={{
              fontFamily: "'Bebas Neue', sans-serif",
              fontSize: '28px',
              letterSpacing: '0.15em',
              color: 'var(--text)',
            }}>
              TECH<span className="gold-shimmer">SUDHAN</span>
            </span>
            <div style={{ width: '2px', height: '24px', background: 'var(--gold)' }} />
          </div>
          <p style={{
            fontSize: '10px',
            letterSpacing: '0.3em',
            color: 'var(--text-dim)',
            textTransform: 'uppercase',
          }}>Premium Electronics Store</p>
        </div>

        {/* Card */}
        <div style={{
          background: 'var(--bg-card)',
          border: '1px solid var(--border)',
          borderTop: '1px solid var(--gold-dim)',
          padding: '40px',
          position: 'relative',
        }}>
          {/* Corner accents */}
          <div style={{ position: 'absolute', top: -1, right: -1, width: '20px', height: '20px', borderTop: '2px solid var(--gold)', borderRight: '2px solid var(--gold)' }} />
          <div style={{ position: 'absolute', bottom: -1, left: -1, width: '20px', height: '20px', borderBottom: '2px solid var(--gold)', borderLeft: '2px solid var(--gold)' }} />

          <h2 style={{
            fontFamily: "'Playfair Display', serif",
            fontSize: '24px',
            fontWeight: '400',
            color: 'var(--text)',
            marginBottom: '28px',
            letterSpacing: '0.02em',
          }}>
            {title}
          </h2>

          {children}
        </div>
      </div>
    </div>
  );
};

export default AuthLayout;