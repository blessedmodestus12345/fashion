import React, { useState } from 'react';
import { ChevronRight, ChevronUp } from 'lucide-react';

const Footer = () => {
  const [contactInput, setContactInput] = useState('');

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (!contactInput.trim()) return;
    alert(`Subscribed: ${contactInput}`);
    setContactInput('');
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const styles = {
    footer: {
      width: '100%',
      backgroundColor: '#000000',
      color: '#ffffff',
      fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
      boxSizing: 'border-box',
      padding: '44px 56px 22px 56px',
      textAlign: 'left',
      position: 'relative',
    },
    topContainer: {
      width: '100%',
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'flex-start',
      gap: '40px',
      marginBottom: '64px',
    },
    appCol: {
      flexShrink: 0,
      minWidth: '250px',
    },
    linksWrapper: {
      display: 'flex',
      gap: '48px',
      flexShrink: 0,
    },
    linkCol: {
      minWidth: '90px',
    },
    signupCol: {
      width: '100%',
      maxWidth: '430px',
    },
    heading: {
      fontSize: '11px',
      fontWeight: 700,
      letterSpacing: '0.4px',
      textTransform: 'uppercase',
      color: '#ffffff',
      margin: '0 0 14px 0',
      whiteSpace: 'nowrap',
    },
    appButtonsRow: {
      display: 'flex',
      alignItems: 'center',
      gap: '8px',
      flexWrap: 'nowrap',
    },
    storeBadge: {
      display: 'flex',
      alignItems: 'center',
      gap: '8px',
      border: '1px solid #52525b',
      borderRadius: '5px',
      padding: '6px 11px',
      backgroundColor: '#000000',
      color: '#ffffff',
      textDecoration: 'none',
      whiteSpace: 'nowrap',
    },
    storeSmallText: {
      fontSize: '8px',
      display: 'block',
      color: '#d4d4d8',
      lineHeight: 1.1,
    },
    storeLargeText: {
      fontSize: '13px',
      fontWeight: 600,
      display: 'block',
      lineHeight: 1.2,
    },
    linkList: {
      listStyle: 'none',
      padding: 0,
      margin: 0,
      display: 'flex',
      flexDirection: 'column',
      gap: '9px',
    },
    linkItem: {
      color: '#e4e4e7',
      textDecoration: 'none',
      fontSize: '12px',
      lineHeight: 1.35,
      display: 'block',
    },
    formBox: {
      display: 'flex',
      alignItems: 'center',
      backgroundColor: '#ffffff',
      borderRadius: '4px',
      overflow: 'hidden',
      height: '46px',
      marginBottom: '14px',
      width: '100%',
    },
    input: {
      flex: 1,
      border: 'none',
      outline: 'none',
      padding: '0 14px',
      fontSize: '12px',
      color: '#111827',
      backgroundColor: 'transparent',
    },
    submitBtn: {
      background: 'none',
      border: 'none',
      padding: '0 16px',
      height: '100%',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      cursor: 'pointer',
      color: '#111827',
    },
    disclaimer: {
      fontSize: '10.5px',
      lineHeight: 1.45,
      color: '#a1a1aa',
      margin: '0 0 10px 0',
      textAlign: 'left',
    },
    underlineLink: {
      color: '#d4d4d8',
      textDecoration: 'underline',
    },
    socialsRow: {
      display: 'flex',
      alignItems: 'center',
      gap: '22px',
      marginTop: '24px',
    },
    socialIcon: {
      color: '#ffffff',
      textDecoration: 'none',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
    },
    scrollTopBtn: {
      position: 'fixed',
      bottom: '54px',
      right: '24px',
      width: '40px',
      height: '40px',
      borderRadius: '50%',
      backgroundColor: '#ffffff',
      color: '#000000',
      border: '1px solid #e5e7eb',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      cursor: 'pointer',
      boxShadow: '0 2px 8px rgba(0,0,0,0.35)',
      zIndex: 40,
    },
    bottomBar: {
      width: '100%',
      paddingTop: '16px',
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
      flexWrap: 'wrap',
      gap: '16px',
      fontSize: '11px',
      color: '#a1a1aa',
    },
    legalLinks: {
      display: 'flex',
      alignItems: 'center',
      gap: '20px',
      flexWrap: 'wrap',
    },
    legalLink: {
      color: '#a1a1aa',
      textDecoration: 'none',
      fontSize: '11px',
    },
    privacyBadge: {
      display: 'inline-flex',
      alignItems: 'center',
      gap: '6px',
      color: '#a1a1aa',
      textDecoration: 'none',
      fontSize: '11px',
    },
    privacyPill: {
      backgroundColor: '#2563eb',
      color: '#ffffff',
      fontSize: '8px',
      fontWeight: 800,
      padding: '1px 5px',
      borderRadius: '9999px',
    },
  };

  const helpLinks = ['Help Center', 'Track Order', 'Shipping Info', 'Returns', 'Contact Us'];
  const companyLinks = ['Careers', 'About', 'Stores', 'Ambassador Program'];
  const quickLinks = ['Blog', 'Size Guide', 'Sitemap', 'Gift Cards', 'Check Gift Card Balance'];
  const bottomLegalLinks = ['Promo T&Cs', 'Privacy Policy', 'Terms of Service', 'CA Supply Chains Act'];

  return (
    <footer style={styles.footer}>
      {/* Top Section */}
      <div style={styles.topContainer}>
        {/* Left: App Download */}
        <div style={styles.appCol}>
          <h4 style={styles.heading}>SHOP FASTER WITH THE APP</h4>
          <div style={styles.appButtonsRow}>
            {/* App Store */}
            <a href="#app-store" style={styles.storeBadge}>
              <svg width="17" height="20" viewBox="0 0 24 24" fill="currentColor">
                <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.81-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M15.96 6.33c.64-.78 1.08-1.86.96-2.94-.93.04-2.06.62-2.72 1.4-.58.68-1.1 1.79-.96 2.84 1.04.08 2.08-.52 2.72-1.3z" />
              </svg>
              <div>
                <span style={styles.storeSmallText}>Download on the</span>
                <span style={styles.storeLargeText}>App Store</span>
              </div>
            </a>

            {/* Google Play */}
            <a href="#google-play" style={styles.storeBadge}>
              <svg width="16" height="18" viewBox="0 0 24 24" fill="currentColor">
                <path d="M3.61 1.814L13.793 12 3.61 22.186a1.75 1.75 0 0 1-.46-1.19V3.004c0-.465.177-.885.46-1.19zm11.244 11.246l2.68 2.68-11.49 6.53 8.81-9.21zm3.88-2.205l2.31 1.313c.65.37.65 1.294 0 1.664l-2.31 1.313-2.82-2.82 2.82-1.47zM6.044 1.73l11.49 6.53-2.68 2.68-8.81-9.21z" />
              </svg>
              <div>
                <span style={styles.storeSmallText}>GET IT ON</span>
                <span style={styles.storeLargeText}>Google Play</span>
              </div>
            </a>
          </div>
        </div>

        {/* Center: 3 Link Columns */}
        <div style={styles.linksWrapper}>
          {/* Help */}
          <div style={styles.linkCol}>
            <h4 style={styles.heading}>HELP</h4>
            <ul style={styles.linkList}>
              {helpLinks.map((item) => (
                <li key={item}>
                  <a href={`#${item.toLowerCase().replace(/\s+/g, '-')}`} style={styles.linkItem}>
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Company */}
          <div style={styles.linkCol}>
            <h4 style={styles.heading}>COMPANY</h4>
            <ul style={styles.linkList}>
              {companyLinks.map((item) => (
                <li key={item}>
                  <a href={`#${item.toLowerCase().replace(/\s+/g, '-')}`} style={styles.linkItem}>
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Quick Links */}
          <div style={{ minWidth: '135px' }}>
            <h4 style={styles.heading}>QUICK LINKS</h4>
            <ul style={styles.linkList}>
              {quickLinks.map((item) => (
                <li key={item}>
                  <a href={`#${item.toLowerCase().replace(/\s+/g, '-')}`} style={styles.linkItem}>
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Right: Newsletter & Socials */}
        <div style={styles.signupCol}>
          <h4 style={styles.heading}>SIGN UP FOR DISCOUNTS + UPDATES</h4>

          <form onSubmit={handleSubscribe} style={styles.formBox}>
            <input
              type="text"
              placeholder="Phone Number or Email"
              value={contactInput}
              onChange={(e) => setContactInput(e.target.value)}
              style={styles.input}
            />
            <button type="submit" aria-label="Submit" style={styles.submitBtn}>
              <ChevronRight size={18} />
            </button>
          </form>

          <p style={styles.disclaimer}>
            By signing up for email, you agree to Fashion Nova&apos;s{' '}
            <a href="#terms" style={styles.underlineLink}>Terms of Service</a> and{' '}
            <a href="#privacy" style={styles.underlineLink}>Privacy Policy</a>.
          </p>

          <p style={styles.disclaimer}>
            By signing up via text, you agree to receive recurring automated promotional and personalized marketing text messages and prerecorded and artificial voice calls (e.g., cart reminders) from Fashion Nova at the cell number used when signing up. Consent is not a condition of any purchase. Reply HELP for help and STOP to cancel. Msg frequency varies. Msg and data rates may apply. By signing up you agree to our{' '}
            <a href="#terms" style={styles.underlineLink}>Terms</a> and{' '}
            <a href="#privacy" style={styles.underlineLink}>Privacy Policy</a>.
          </p>

          {/* Social Icons Row */}
          <div style={styles.socialsRow}>
            {/* Instagram */}
            <a href="#instagram" aria-label="Instagram" style={styles.socialIcon}>
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
                <circle cx="12" cy="12" r="4" />
                <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
              </svg>
            </a>

            {/* TikTok */}
            <a href="#tiktok" aria-label="TikTok" style={styles.socialIcon}>
              <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-2.88 2.5 2.89 2.89 0 0 1-2.89-2.89 2.89 2.89 0 0 1 2.89-2.89c.28 0 .54.04.79.1v-3.5a6.37 6.37 0 0 0-.79-.05A6.34 6.34 0 0 0 3.15 15a6.34 6.34 0 0 0 6.34 6.34 6.34 6.34 0 0 0 6.34-6.34V8.71a8.21 8.21 0 0 0 4.76 1.52V6.78a4.85 4.85 0 0 1-1-.09z" />
              </svg>
            </a>

            {/* YouTube */}
            <a href="#youtube" aria-label="YouTube" style={styles.socialIcon}>
              <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                <path d="M23.5 6.2a3 3 0 0 0-2.1-2.1C19.5 3.5 12 3.5 12 3.5s-7.5 0-9.4.6A3 3 0 0 0 .5 6.2 31.5 31.5 0 0 0 0 12a31.5 31.5 0 0 0 .5 5.8 3 3 0 0 0 2.1 2.1c1.9.6 9.4.6 9.4.6s7.5 0 9.4-.6a3 3 0 0 0 2.1-2.1A31.5 31.5 0 0 0 24 12a31.5 31.5 0 0 0-.5-5.8zM9.6 15.6V8.4l6.3 3.6-6.3 3.6z" />
              </svg>
            </a>

            {/* Snapchat */}
            <a href="#snapchat" aria-label="Snapchat" style={styles.socialIcon}>
              <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                <path d="M12 2c-3.1 0-5.4 2.2-5.4 5.3 0 .8.1 1.6.2 2.2-.3.2-.7.2-1 .1-.4-.1-.8.1-.9.5-.1.4.1.8.5 1 .6.2 1.2.5 1.3.9.1.4-.3 1.4-1.7 2.5-.9.7-1.9 1.1-2.6 1.3-.4.1-.6.5-.5.9.1.3.4.5.7.6 1.1.2 2.1.5 2.5 1.1.3.5.4 1 .8 1.2.4.2 1 .1 1.8 0 .8-.1 1.7-.1 2.7.4.6.3 1.3.5 2 .5s1.4-.2 2-.5c1-.5 1.9-.5 2.7-.4.8.1 1.4.2 1.8 0 .4-.2.5-.7.8-1.2.4-.6 1.4-.9 2.5-1.1.3-.1.6-.3.7-.6.1-.4-.1-.8-.5-.9-.7-.2-1.7-.6-2.6-1.3-1.4-1.1-1.8-2.1-1.7-2.5.1-.4.7-.7 1.3-.9.4-.2.6-.6.5-1-.1-.4-.5-.6-.9-.5-.3.1-.7.1-1-.1.1-.6.2-1.4.2-2.2C17.4 4.2 15.1 2 12 2z" />
              </svg>
            </a>

            {/* Facebook */}
            <a href="#facebook" aria-label="Facebook" style={styles.socialIcon}>
              <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                <path d="M12 2a10 10 0 0 0-1.56 19.88v-7h-2.5v-2.88h2.5V9.8c0-2.47 1.47-3.83 3.72-3.83 1.08 0 2.2.19 2.2.19v2.42h-1.24c-1.22 0-1.6.76-1.6 1.54v1.88h2.73l-.44 2.88h-2.29v7A10 10 0 0 0 12 2z" />
              </svg>
            </a>

            {/* Pinterest */}
            <a href="#pinterest" aria-label="Pinterest" style={styles.socialIcon}>
              <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                <path d="M12 2a10 10 0 0 0-3.64 19.31c-.1-.82-.19-2.08.04-2.97l1.36-5.77s-.35-.7-.35-1.73c0-1.62.94-2.83 2.11-2.83 1 0 1.48.75 1.48 1.65 0 1-.64 2.51-.97 3.9-.28 1.16.58 2.11 1.73 2.11 2.08 0 3.68-2.19 3.68-5.35 0-2.8-2.01-4.76-4.88-4.76-3.33 0-5.28 2.5-5.28 5.08 0 1 .39 2.08.87 2.67.1.12.11.22.08.34l-.32 1.32c-.05.21-.17.26-.39.16-1.45-.68-2.36-2.8-2.36-4.51 0-3.67 2.67-7.04 7.69-7.04 4.04 0 7.18 2.88 7.18 6.72 0 4.01-2.53 7.24-6.04 7.24-1.18 0-2.29-.61-2.67-1.34l-.73 2.77c-.26 1.01-.97 2.28-1.45 3.05A10 10 0 1 0 12 2z" />
              </svg>
            </a>
          </div>
        </div>
      </div>

      {/* Floating Scroll-to-Top Button */}
      <button onClick={scrollToTop} aria-label="Scroll to top" style={styles.scrollTopBtn}>
        <ChevronUp size={20} />
      </button>

      {/* Bottom Legal Bar */}
      <div style={styles.bottomBar}>
        <span>© 2026 Fashion Nova, LLC All Rights Reserved</span>

        <div style={styles.legalLinks}>
          {bottomLegalLinks.map((item) => (
            <a key={item} href={`#${item.toLowerCase().replace(/\s+/g, '-')}`} style={styles.legalLink}>
              {item}
            </a>
          ))}
          <a href="#privacy-choices" style={styles.privacyBadge}>
            Your privacy choices
            <span style={styles.privacyPill}>✓✕</span>
          </a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
