import { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import './Header.css';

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

  const scrollToSection = (id) => {
    const el = document.getElementById(id);
    if (!el) return;

    const header = document.querySelector('.header');
    const offset = header ? header.getBoundingClientRect().height + 8 : 16;
    const top = el.getBoundingClientRect().top + window.scrollY - offset;
    window.scrollTo({ top: Math.max(0, top), behavior: 'smooth' });
  };

  const handleNavClick = (link, e) => {
    closeMenu();
    if (link.hash) {
      e.preventDefault();
      if (location.pathname === '/') {
        // Fecha o menu mobile antes de calcular o offset do header
        window.setTimeout(() => scrollToSection(link.hash), 50);
      } else {
        navigate({ pathname: '/', hash: `#${link.hash}` });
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
