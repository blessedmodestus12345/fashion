import React, { useState } from 'react';
import Nav from './components/nav';
import SubNav from './components/subnav';
import Footer from './components/footer';

const App = () => {
  const [activeDept, setActiveDept] = useState('WOMEN');
  const [activeSub, setActiveSub] = useState('Holiday Deals');

  // Sample products organized by department & subnav category
  const catalog = {
    WOMEN: {
      'Holiday Deals': ['Festive Faux Fur Maxi Dress', 'Red Velvet Mini Dress', 'Sequin Party Jumpsuit'],
      Jackets: ['Cropped Faux Leather Moto Jacket', 'Plush Teddy Coat', 'Oversized Denim Jacket'],
      'Formal Shop': ['Satin Halter Gown', 'Off-Shoulder Evening Dress', 'Structured Blazer Set'],
      Sweaters: ['Cable Knit Cardigan', 'Off-Shoulder Ribbed Sweater', 'Turtleneck Sweater Dress'],
    },
    MEN: {
      'Holiday Deals': ['Velour Tracksuit Set', 'Quilted Bomber Jacket', 'Distressed Stacked Jeans'],
      Jackets: ['Varsity Leather Jacket', 'Puffer Bubble Coat', 'Sherpa Lined Trucker Jacket'],
      'Formal Shop': ['Slim Fit Tuxedo Suit', 'Satin Dress Shirt', 'Tailored Pleated Trousers'],
      Sweaters: ['Mock Neck Knit Pullover', 'Striped Cardigan', 'Heavyweight Hoodie'],
    },
    'PLUS+CURVE': {
      'Holiday Deals': ['Curve Faux Fur Dress Set', 'Curve Metallic Bodysuit', 'Curve Velvet Wrap Dress'],
      Jackets: ['Curve Trench Coat', 'Curve Moto Biker Jacket', 'Curve Cropped Puffer'],
      'Formal Shop': ['Curve Mermaid Maxi Gown', 'Curve Draped Satin Dress', 'Curve Lace Jumpsuit'],
      Sweaters: ['Curve Oversized Knit Sweater', 'Curve Cozy Lounge Set', 'Curve Ribbed Maxi Cardigan'],
    },
    SPORT: {
      'Holiday Deals': ['Seamless Sculpt Set', 'Zip-Up Cropped Track Jacket', 'High-Waist Flare Leggings'],
      Jackets: ['Windbreaker Running Jacket', 'Fleece Zip Hoodie', 'Lightweight Training Vest'],
      'Formal Shop': ['Tennis Dress Set', 'Golf Polo & Skort Set', 'Ribbed Studio Bodysuit'],
      Sweaters: ['Half-Zip Fleece Pullover', 'Cropped Sweatshirt', 'Knit Warm-Up Top'],
    },
    KIDS: {
      'Holiday Deals': ['Mini Faux Fur Coat', 'Holiday Plaid Dress', 'Matching Family Pajama Set'],
      Jackets: ['Kids Puffer Jacket', 'Mini Denim Jacket', 'Varsity Bomber'],
      'Formal Shop': ['Kids Velvet Party Dress', 'Boys 3-Piece Suit Set', 'Tulle Bow Dress'],
      Sweaters: ['Cozy Knit Pullover', 'Button-Up Cardigan', 'Holiday Graphic Sweater'],
    },
  };

  const currentProducts =
    catalog[activeDept]?.[activeSub] || [];

  const styles = {
    hero: {
      width: '100%',
      padding: '48px 24px',
      backgroundColor: '#111111',
      color: '#ffffff',
      textAlign: 'center',
      fontFamily: 'sans-serif',
      boxSizing: 'border-box',
    },
    heroTag: {
      fontSize: '12px',
      letterSpacing: '2px',
      textTransform: 'uppercase',
      color: '#f87171',
      marginBottom: '8px',
    },
    heroTitle: {
      fontSize: '36px',
      fontWeight: 900,
      margin: '0 0 12px 0',
    },
    productGrid: {
      display: 'grid',
      gridTemplateColumns: 'repeat(3, 1fr)',
      gap: '20px',
      padding: '32px 24px',
      fontFamily: 'sans-serif',
    },
    card: {
      border: '1px solid #e5e7eb',
      padding: '24px',
      borderRadius: '8px',
      backgroundColor: '#f9fafb',
    },
  };

  return (
    <div>
      {/* First Navbar */}
      <Nav activeDept={activeDept} setActiveDept={setActiveDept} />

      {/* Second Navbar (links stay the same) */}
      <SubNav activeSub={activeSub} setActiveSub={setActiveSub} />

      {/* Dynamic Hero Page */}
      <section style={styles.hero}>
        <p style={styles.heroTag}>{activeDept} COLLECTION</p>
        <h1 style={styles.heroTitle}>{activeSub.toUpperCase()}</h1>
        <p>Showing {activeDept.toLowerCase()} products in {activeSub}</p>
      </section>

      {/* Dynamic Product List */}
      <section style={styles.productGrid}>
        {currentProducts.map((product) => (
          <div key={product} style={styles.card}>
            <p style={{ fontSize: '11px', color: '#6b7280', fontWeight: 700 }}>
              {activeDept} • {activeSub}
            </p>
            <h3 style={{ marginTop: '8px', fontSize: '16px' }}>{product}</h3>
          </div>
        ))}
        <Footer />
      </section>
    </div>
  );
};

export default App;
