import { useQuery } from '@tanstack/react-query';
import { Link } from 'react-router-dom';
import {
  CreditCard,
  Search,
  CheckCircle2,
  Printer,
  Package,
  GraduationCap,
  ArrowRight,
  Loader2,
  FileText,
} from 'lucide-react';
import AdminLayout from './components/AdminLayout';
import { getDashboardStats } from '../../services/admin.service';
import { STATUS_LABELS } from '../../utils/constants';

const STATUS_CARDS = [
  { key: 'pending_payment', label: STATUS_LABELS.pending_payment, icon: CreditCard },
  { key: 'payment_review', label: STATUS_LABELS.payment_review, icon: Search },
  { key: 'payment_approved', label: STATUS_LABELS.payment_approved, icon: CheckCircle2 },
  { key: 'card_production', label: STATUS_LABELS.card_production, icon: Printer },
  { key: 'card_delivered', label: STATUS_LABELS.card_delivered, icon: Package },
  { key: 'active', label: STATUS_LABELS.active, icon: GraduationCap },
];

export default function AdminDashboardPage() {
  const { data: stats, isLoading } = useQuery({
    queryKey: ['dashboardStats'],
    queryFn: getDashboardStats,
  });

  return (
    <AdminLayout>
      <div className="admin-dashboard">
        <div className="admin-dashboard__header">
          <div>
            <h1 className="admin-dashboard__title">Dashboard</h1>
            <p className="admin-dashboard__subtitle">
              Visão geral das solicitações de carteirinha.
            </p>
          </div>
          <Link to="/admin/cadastros" className="admin-btn admin-btn--primary admin-btn--md">
            Ver todos os cadastros
            <ArrowRight />
          </Link>
        </div>

        {isLoading && (
          <div className="admin-dashboard__loading">
            <Loader2 className="admin-btn__spinner" />
          </div>
        )}

        {stats && (
          <>
            <div className="admin-dashboard__total">
              <div className="admin-dashboard__total-icon">
                <FileText />
              </div>
              <div>
                <p className="admin-dashboard__total-number">{stats.total}</p>
                <p className="admin-dashboard__total-label">Total de solicitações</p>
              </div>
            </div>

            <div className="admin-dashboard__grid">
              {STATUS_CARDS.map((card) => {
                const Icon = card.icon;
                return (
                  <Link
                    key={card.key}
                    to={`/admin/cadastros?status=${card.key}`}
                    className="admin-dashboard__stat"
                  >
                    <div className="admin-dashboard__stat-top">
                      <span className="admin-dashboard__stat-label">{card.label}</span>
                      <span className="admin-dashboard__stat-icon">
                        <Icon />
                      </span>
                    </div>
                    <p className="admin-dashboard__stat-count">{stats[card.key] ?? 0}</p>
                  </Link>
                );
              })}
            </div>
          </>
        )}
      </div>
    </AdminLayout>
  );
}
