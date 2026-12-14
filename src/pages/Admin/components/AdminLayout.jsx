import { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import {
  LayoutDashboard,
  Users,
  ShieldCheck,
  UserCog,
  LogOut,
  Menu,
  X,
  PanelLeftClose,
  PanelLeft,
} from 'lucide-react';
import { useAdminAuth } from '../../../context/AdminAuthContext';
import { Button } from '@/components/ui/button';

const NAV_ITEMS = [
  { to: '/admin', label: 'Dashboard', icon: LayoutDashboard, exact: true },
  { to: '/admin/cadastros', label: 'Cadastros', icon: Users },
  { to: '/admin/validacoes', label: 'Validações', icon: ShieldCheck },
  { to: '/admin/usuarios', label: 'Administradores', icon: UserCog },
];

const STORAGE_KEY = 'umes-admin-sidebar-collapsed';

export default function AdminLayout({ children }) {
  const { admin, logout } = useAdminAuth();
  const location = useLocation();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [collapsed, setCollapsed] = useState(() => {
    try {
      return localStorage.getItem(STORAGE_KEY) === '1';
    } catch {
      return false;
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, collapsed ? '1' : '0');
    } catch {
      /* ignore */
    }
  }, [collapsed]);

  useEffect(() => {
    setMobileOpen(false);
  }, [location.pathname]);

  const isActive = (to, exact) => {
    if (exact) return location.pathname === to;
    return location.pathname.startsWith(to);
  };

  return (
    <div
      className={`admin-root admin-shell${collapsed ? ' admin-shell--collapsed' : ''}${
        mobileOpen ? ' admin-shell--mobile-open' : ''
      }`}
    >
      {mobileOpen && (
        <button
          type="button"
          className="admin-shell__overlay"
          aria-label="Fechar menu"
          onClick={() => setMobileOpen(false)}
        />
      )}

      <aside className="admin-shell__sidebar">
        <div className="admin-shell__brand">
          <img src="/logo-umes-color.png" alt="UMES" className="admin-shell__logo" />
          <div className="admin-shell__brand-text">
            <p className="admin-shell__brand-name">UMES Betim</p>
            <p className="admin-shell__brand-sub">Painel Admin</p>
          </div>
          <Button
            variant="ghost"
            size="icon"
            className="admin-shell__mobile-only"
            onClick={() => setMobileOpen(false)}
            aria-label="Fechar menu"
          >
            <X />
          </Button>
        </div>

        <nav className="admin-shell__nav">
          {NAV_ITEMS.map((item) => {
            const Icon = item.icon;
            const active = isActive(item.to, item.exact);
            return (
              <Link
                key={item.to}
                to={item.to}
                title={item.label}
                className={`admin-shell__link${active ? ' admin-shell__link--active' : ''}`}
                onClick={() => setMobileOpen(false)}
              >
                <Icon className="admin-shell__link-icon" />
                <span className="admin-shell__link-label">{item.label}</span>
              </Link>
            );
          })}
        </nav>

        <div className="admin-shell__footer">
          <Button
            variant="ghost"
            size="sm"
            className="admin-shell__collapse-btn admin-shell__desktop-only"
            onClick={() => setCollapsed((v) => !v)}
            aria-label={collapsed ? 'Expandir menu' : 'Recolher menu'}
            title={collapsed ? 'Expandir menu' : 'Recolher menu'}
          >
            {collapsed ? <PanelLeft /> : <PanelLeftClose />}
            <span className="admin-shell__link-label">{collapsed ? 'Expandir' : 'Recolher'}</span>
          </Button>

          <p className="admin-shell__user">{admin?.name}</p>

          <Button
            variant="outline"
            size="sm"
            className="admin-shell__logout"
            onClick={logout}
            title="Sair"
          >
            <LogOut />
            <span className="admin-shell__link-label">Sair</span>
          </Button>
        </div>
      </aside>

      <div className="admin-shell__main">
        <header className="admin-shell__topbar">
          <Button
            variant="ghost"
            size="icon"
            className="admin-shell__mobile-only"
            onClick={() => setMobileOpen(true)}
            aria-label="Abrir menu"
          >
            <Menu />
          </Button>
          <Button
            variant="ghost"
            size="icon"
            className="admin-shell__desktop-only"
            onClick={() => setCollapsed((v) => !v)}
            aria-label={collapsed ? 'Expandir menu' : 'Recolher menu'}
          >
            {collapsed ? <PanelLeft /> : <PanelLeftClose />}
          </Button>
          <span className="admin-shell__topbar-title admin-shell__mobile-only">UMES Admin</span>
        </header>

        <main className="admin-shell__content">{children}</main>
      </div>
    </div>
  );
}
