import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useAdminAuth } from '../../../context/AdminAuthContext';
import './AdminLayout.css';

const NAV_ITEMS = [
  { to: '/admin', label: 'Dashboard', exact: true },
  { to: '/admin/cadastros', label: 'Cadastros' },
  { to: '/admin/validacoes', label: 'Validações' },
  { to: '/admin/usuarios', label: 'Administradores' },
];

export default function AdminLayout({ children }) {
  const { admin, logout } = useAdminAuth();
  const location = useLocation();
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const isActive = (to, exact) => {
    if (exact) return location.pathname === to;
    return location.pathname.startsWith(to);
  };

  const closeSidebar = () => setSidebarOpen(false);

  return (
    <div className="admin-layout">
      {sidebarOpen && (
        <div className="admin-overlay" onClick={closeSidebar} />
      )}

      <aside className={`admin-sidebar${sidebarOpen ? ' admin-sidebar--open' : ''}`}>
        <div className="admin-sidebar__brand">
          <img src="/logo-umes.png" alt="UMES" className="admin-sidebar__logo" />
          <div>
            <p className="admin-sidebar__name">UMES Betim</p>
            <p className="admin-sidebar__subtitle">Painel Admin</p>
          </div>
        </div>

        <nav className="admin-sidebar__nav">
          {NAV_ITEMS.map((item) => (
            <Link
              key={item.to}
              to={item.to}
              onClick={closeSidebar}
              className={`admin-sidebar__link ${isActive(item.to, item.exact) ? 'admin-sidebar__link--active' : ''}`}
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="admin-sidebar__footer">
          <p className="admin-sidebar__user">{admin?.name}</p>
          <button className="admin-sidebar__logout" onClick={logout}>
            Sair
          </button>
        </div>
      </aside>

      <main className="admin-main">
        <button
          className="admin-hamburger"
          onClick={() => setSidebarOpen(true)}
          aria-label="Abrir menu"
        >
          ☰
        </button>
        {children}
      </main>
    </div>
  );
}
