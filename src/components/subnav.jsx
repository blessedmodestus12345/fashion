import React from 'react';

const SubNav = ({ activeSub, setActiveSub }) => {
  const subLinks = [
    'Holiday Deals',
    'Jackets',
    'Formal Shop',
    'Sweaters',
  ];

  const styles = {
    subNav: {
      width: '100%',
      boxSizing: 'border-box',
      padding: '10px 24px',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      gap: '24px',
      borderBottom: '1px solid #e5e7eb',
      backgroundColor: '#ffffff',
      fontFamily: 'sans-serif',
    },
    subNavBtn: (isActive) => ({
      background: 'none',
      border: 'none',
      borderBottom: isActive ? '2px solid #000000' : '2px solid transparent',
      padding: '4px 0',
      fontSize: '12px',
      fontWeight: isActive ? 700 : 500,
      color: isActive ? '#000000' : '#1f2937',
      cursor: 'pointer',
      whiteSpace: 'nowrap',
    }),
  };

  return (
    <nav style={styles.subNav}>
      {subLinks.map((link) => (
        <button
          key={link}
          onClick={() => setActiveSub(link)}
          style={styles.subNavBtn(activeSub === link)}
        >
          {link}
        </button>
      ))}
    </nav>
  );
};

export default SubNav;
