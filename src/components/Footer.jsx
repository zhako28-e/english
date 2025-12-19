import React from 'react';

function Footer() {
  const year = new Date().getFullYear();
  
  // Стили прямо здесь для простоты, или можно вынести в CSS
  const footerStyle = {
    marginTop: '60px',
    padding: '30px 0',
    borderTop: '1px solid rgba(255,255,255,0.3)',
    textAlign: 'center',
    color: 'var(--hunter-green)',
    fontFamily: 'var(--font-body)',
    fontSize: '0.9rem',
    display: 'flex',
    flexDirection: 'column',
    gap: '10px',
    opacity: 0.8
  };

  const linkStyle = {
    color: 'var(--pine-teal)',
    textDecoration: 'none',
    fontWeight: '600',
    margin: '0 10px',
    transition: 'color 0.2s'
  };

  return (
    <footer style={footerStyle}>
      <div>
        <span style={{ fontFamily: 'var(--font-display)', fontSize: '1.2rem', letterSpacing: '1px' }}>
          Eolingo
        </span>
        <span style={{ margin: '0 10px' }}>|</span>
        <span>Учи английский легко</span>
      </div>
      
      <div style={{ marginTop: '10px' }}>
        © {year} Все права защищены.
      </div>

    </footer>
  );
}

export default Footer;