import { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import './Header.css';

const PARTNER_LOGOS = [
  { src: '/logo-une.png', alt: 'UNE', blend: true },
  { src: '/logo-ubes.png', alt: 'UBES' },
  { src: '/logo-anpg.png', alt: 'ANPG' },
  { src: '/logo-cuca.png', alt: 'CUCA da UNE/Mineiro' },
  { src: '/logo-asset11.png', alt: 'Parceiro' },
];

const NAV_LINKS = [
  { to: '/carteirinha-estudantil', label: 'O que é o Documento do Estudante?' },
  { to: '/gremio-estudantil', label: 'Organize-se no Grêmio Estudantil' },
  { to: '/', hash: 'faq', label: 'Perguntas Frequentes' },
  { to: '/validar', label: 'Validar Carteirinha' },
  { to: '/ativar', label: 'Ativar Carteirinha' },
  { to: '/status', label: 'Minha Solicitação' },
];

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  const closeMenu = () => setMenuOpen(false);

  const isActive = (to) => location.pathname === to;

  const handleNavClick = (link, e) => {
    closeMenu();
    if (link.hash) {
      e.preventDefault();
      if (location.pathname === '/') {
        document.getElementById(link.hash)?.scrollIntoView({ behavior: 'smooth' });
      } else {
        navigate('/');
        setTimeout(() => {
          document.getElementById(link.hash)?.scrollIntoView({ behavior: 'smooth' });
        }, 300);
      }
    }
  };

  const renderLink = (link, extraClass = '') => {
    const className = `header__nav-link${isActive(link.to) ? ' header__nav-link--active' : ''}${extraClass ? ` ${extraClass}` : ''}`;

    if (link.hash) {
      return (
        <a
          key={link.to + link.hash}
          href={`/#${link.hash}`}
          className={className}
          onClick={(e) => handleNavClick(link, e)}
        >
          {link.label}
        </a>
      );
    }

    return (
      <Link
        key={link.to}
        to={link.to}
        className={className}
        onClick={closeMenu}
      >
        {link.label}
      </Link>
    );
  };

  return (
    <header className="header">
      {/* Topo — branding */}
      <div className="header__brand-bar">
        <div className="container header__brand-inner">
          <Link to="/" className="header__brand" onClick={closeMenu}>
            <div className="header__logo-wrapper">
              <img src="/logo-umes.png" alt="UMES Betim" className="header__logo" />
            </div>
          </Link>

          <div className="header__divider" />

          <div className="header__partners">
            {PARTNER_LOGOS.map((logo) => (
              <img
                key={logo.alt}
                src={logo.src}
                alt={logo.alt}
                className={`header__partner-logo${logo.blend ? ' header__partner-logo--screen' : ''}`}
                title={logo.alt}
              />
            ))}
          </div>

          <div className="header__brand-actions">
            <Link to="/cadastro" className="btn btn--sm header__cta-btn" onClick={closeMenu}>
              Solicitar Carteirinha
            </Link>
          </div>

          <button
            className="header__hamburger"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Menu"
          >
            <span className={`header__hamburger-icon${menuOpen ? ' header__hamburger-icon--open' : ''}`} />
          </button>
        </div>
      </div>

      {/* Nav bar */}
      <nav className="header__nav-bar">
        <div className="header__nav-inner">
          {NAV_LINKS.map((link) => renderLink(link))}
        </div>
      </nav>

      {/* Menu mobile */}
      {menuOpen && (
        <div className="header__mobile-menu">
          {NAV_LINKS.map((link) => renderLink(link, 'header__mobile-link'))}
          <Link
            to="/cadastro"
            className="header__mobile-link header__mobile-link--cta"
            onClick={closeMenu}
          >
            Solicitar Carteirinha
          </Link>
        </div>
      )}
    </header>
  );
}
