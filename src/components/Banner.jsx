const Banner = ({
  searchText,
  setSearchText,
  sortOrder,
  setSortOrder,
  selectedMobiles,
  setSelectedMobiles,
  selectedGadgets,
  setSelectedGadgets,
}) => {
  const selectStyle = {
    padding: '10px 16px',
    background: 'var(--bg-card)',
    border: '1px solid var(--border)',
    color: 'var(--text)',
    fontSize: '11px',
    letterSpacing: '0.1em',
    fontFamily: "'DM Mono', monospace",
    cursor: 'pointer',
    outline: 'none',
    transition: 'border-color 0.2s',
    appearance: 'none',
    paddingRight: '32px',
  };

  return (
    <div style={{
      background: 'rgba(8,8,8,0.98)',
      backdropFilter: 'blur(20px)',
      borderBottom: '1px solid var(--border)',
      padding: '16px 32px',
      position: 'sticky',
      top: '64px',
      zIndex: 90,
    }}>
      <div style={{
        maxWidth: '1400px',
        margin: '0 auto',
        display: 'flex',
        gap: '12px',
        alignItems: 'center',
        flexWrap: 'wrap',
      }}>
        {/* Search */}
        <div style={{ position: 'relative', flex: '1', minWidth: '220px' }}>
          <span style={{
            position: 'absolute',
            left: '12px',
            top: '50%',
            transform: 'translateY(-50%)',
            color: 'var(--gold)',
            fontSize: '12px',
          }}>
            ◎
          </span>
          <input
            value={searchText}
            onChange={(e) => setSearchText(e.target.value)}
            placeholder="Search products..."
            style={{
              width: '100%',
              padding: '10px 16px 10px 32px',
              background: 'var(--bg-card)',
              border: '1px solid var(--border)',
              color: 'var(--text)',
              fontSize: '11px',
              letterSpacing: '0.1em',
              fontFamily: "'DM Mono', monospace",
              outline: 'none',
              transition: 'border-color 0.2s',
            }}
            onFocus={e => e.target.style.borderColor = 'var(--gold)'}
            onBlur={e => e.target.style.borderColor = 'var(--border)'}
          />
        </div>

        {/* Brand */}
        <div style={{ position: 'relative' }}>
          <select
            value={selectedMobiles}
            onChange={(e) => setSelectedMobiles(e.target.value)}
            style={selectStyle}
            onFocus={e => e.target.style.borderColor = 'var(--gold)'}
            onBlur={e => e.target.style.borderColor = 'var(--border)'}
          >
            <option value="all">All Brands</option>
            <option value="Samsung">Samsung</option>
            <option value="Apple">Apple</option>
            <option value="OnePlus">OnePlus</option>
            <option value="Vivo">Vivo</option>
            <option value="Motorola">Motorola</option>
            <option value="boAt">boAt</option>
          </select>
          <span style={{ position: 'absolute', right: '10px', top: '50%', transform: 'translateY(-50%)', color: 'var(--gold)', fontSize: '10px', pointerEvents: 'none' }}>▼</span>
        </div>

        {/* Category */}
        <div style={{ position: 'relative' }}>
          <select
            value={selectedGadgets}
            onChange={(e) => setSelectedGadgets(e.target.value)}
            style={selectStyle}
            onFocus={e => e.target.style.borderColor = 'var(--gold)'}
            onBlur={e => e.target.style.borderColor = 'var(--border)'}
          >
            <option value="all">All Categories</option>
            <option value="mobile">Mobile Phones</option>
            <option value="watch">Smart Watches</option>
            <option value="Headphone">Audio</option>
            <option value="charger">Chargers</option>
            <option value="Mobile Case">Cases</option>
          </select>
          <span style={{ position: 'absolute', right: '10px', top: '50%', transform: 'translateY(-50%)', color: 'var(--gold)', fontSize: '10px', pointerEvents: 'none' }}>▼</span>
        </div>

        {/* Sort */}
        <div style={{ position: 'relative' }}>
          <select
            value={sortOrder}
            onChange={(e) => setSortOrder(e.target.value)}
            style={selectStyle}
            onFocus={e => e.target.style.borderColor = 'var(--gold)'}
            onBlur={e => e.target.style.borderColor = 'var(--border)'}
          >
            <option value="">Sort By</option>
            <option value="low">Price ↑ Low to High</option>
            <option value="high">Price ↓ High to Low</option>
          </select>
          <span style={{ position: 'absolute', right: '10px', top: '50%', transform: 'translateY(-50%)', color: 'var(--gold)', fontSize: '10px', pointerEvents: 'none' }}>▼</span>
        </div>
      </div>
    </div>
  );
};

export default Banner;