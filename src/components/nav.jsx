import React from 'react';
import {
  Search,
  Camera,
  History,
  User,
  Heart,
  ShoppingBag,
} from 'lucide-react';

const Nav = ({ activeDept, setActiveDept }) => {
  const departments = [
    { name: 'WOMEN', isNew: false },
    { name: 'PLUS+CURVE', isNew: false },
    { name: 'MEN', isNew: false },
    { name: 'SPORT', isNew: true },
    { name: 'KIDS', isNew: false },
  ];

  const styles = {
    navbar: {
      width: '100%',
      backgroundColor: '#ffffff',
      color: '#000000',
      borderBottom: '1px solid #e5e7eb',
      fontFamily: 'sans-serif',
      position: 'sticky',
      top: 0,
      zIndex: 50,
    },
    container: {
      width: '100%',
      boxSizing: 'border-box',
      padding: '0 24px',
      height: '64px',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      gap: '16px',
    },
    navLeft: {
      display: 'flex',
      alignItems: 'center',
      gap: '24px',
    },
    logo: {
      fontSize: '24px',
      letterSpacing: '-0.5px',
      textDecoration: 'none',
      color: '#000000',
      fontWeight: 400,
      whiteSpace: 'nowrap',
    },
    logoBold: {
      fontWeight: 900,
    },
    deptList: {
      display: 'flex',
      alignItems: 'center',
      gap: '20px',
    },
    deptBtn: (isActive) => ({
      position: 'relative',
      background: 'none',
      border: 'none',
      borderBottom: isActive ? '2px solid #000000' : '2px solid transparent',
      padding: '20px 0',
      fontSize: '12px',
      fontWeight: 700,
      letterSpacing: '0.5px',
      color: isActive ? '#000000' : '#1f2937',
      cursor: 'pointer',
    }),
    newBadge: {
      position: 'absolute',
      top: '6px',
      left: '50%',
      transform: 'translateX(-50%)',
      backgroundColor: '#b91c1c',
      color: '#ffffff',
      fontSize: '9px',
      fontWeight: 800,
      padding: '1px 6px',
      borderRadius: '9999px',
      lineHeight: 1.2,
    },
    searchWrapper: {
      flex: 1,
      maxWidth: '460px',
      margin: '0 8px',
    },
    searchBox: {
      display: 'flex',
      alignItems: 'center',
      width: '100%',
      backgroundColor: '#f5f5f5',
      borderRadius: '9999px',
      padding: '8px 16px',
    },
    searchIcon: {
      color: '#6b7280',
      marginRight: '10px',
      flexShrink: 0,
    },
    searchInput: {
      width: '100%',
      border: 'none',
      background: 'transparent',
      fontSize: '12px',
      color: '#1f2937',
      outline: 'none',
    },
    cameraBtn: {
      background: 'none',
      border: 'none',
      color: '#374151',
      marginLeft: '8px',
      padding: 0,
      display: 'flex',
      alignItems: 'center',
      cursor: 'pointer',
    },
    navRight: {
      display: 'flex',
      alignItems: 'center',
      gap: '16px',
      flexShrink: 0,
    },
    countryBtn: {
      background: 'none',
      border: 'none',
      fontSize: '12px',
      fontWeight: 700,
      color: '#1f2937',
      cursor: 'pointer',
    },
    iconBtn: {
      background: 'none',
      border: 'none',
      color: '#1f2937',
      padding: 0,
      display: 'flex',
      alignItems: 'center',
      cursor: 'pointer',
    },
    bagBtn: {
      position: 'relative',
      background: 'none',
      border: 'none',
      color: '#1f2937',
      padding: 0,
      display: 'flex',
      alignItems: 'center',
      cursor: 'pointer',
    },
    bagDot: {
      position: 'absolute',
      bottom: '-2px',
      right: '-2px',
      width: '10px',
      height: '10px',
      backgroundColor: '#b91c1c',
      borderRadius: '50%',
      border: '2px solid #ffffff',
    },
  };

  return (
    <header style={styles.navbar}>
      <div style={styles.container}>
        <div style={styles.navLeft}>
          <a href="/" style={styles.logo}>
            <span style={styles.logoBold}>FASHION</span>NOVA
          </a>

          <nav style={styles.deptList}>
            {departments.map((dept) => (
              <button
                key={dept.name}
                onClick={() => setActiveDept(dept.name)}
                style={styles.deptBtn(activeDept === dept.name)}
              >
                {dept.isNew && <span style={styles.newBadge}>NEW</span>}
                {dept.name}
              </button>
            ))}
          </nav>
        </div>

        <div style={styles.searchWrapper}>
          <div style={styles.searchBox}>
            <Search style={styles.searchIcon} size={16} />
            <input
              type="text"
              placeholder={`Search within ${activeDept}`}
              style={styles.searchInput}
            />
            <button
              type="button"
              aria-label="Visual Search"
              style={styles.cameraBtn}
            >
              <Camera size={16} />
            </button>
          </div>
        </div>

        <div style={styles.navRight}>
          <button style={styles.countryBtn}>NG</button>
          <button aria-label="Recently Viewed" style={styles.iconBtn}>
            <History size={20} strokeWidth={1.75} />
          </button>
          <button aria-label="Account" style={styles.iconBtn}>
            <User size={20} strokeWidth={1.75} />
          </button>
          <button aria-label="Wishlist" style={styles.iconBtn}>
            <Heart size={20} strokeWidth={1.75} />
          </button>
          <button aria-label="Shopping Bag" style={styles.bagBtn}>
            <ShoppingBag size={20} strokeWidth={1.75} />
            <span style={styles.bagDot} />
          </button>
        </div>
      </div>
    </header>
  );
};

export default Nav;
