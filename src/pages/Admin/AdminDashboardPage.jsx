import { useQuery } from '@tanstack/react-query';
import { Link } from 'react-router-dom';
import AdminLayout from './components/AdminLayout';
import { getDashboardStats } from '../../services/admin.service';
import { STATUS_LABELS } from '../../utils/constants';
import './AdminDashboardPage.css';

export default function AdminDashboardPage() {
  const { data: stats, isLoading } = useQuery({
    queryKey: ['dashboardStats'],
    queryFn: getDashboardStats,
  });

  return (
    <AdminLayout>
      <div className="dashboard">
        <h1 className="dashboard__title">Dashboard</h1>

        {isLoading && (
          <div className="dashboard__loading">
            <span className="spinner" />
          </div>
        )}

        {stats && (
          <>
            <div className="dashboard__total">
              <span className="dashboard__total-number">{stats.total}</span>
              <span className="dashboard__total-label">Total de Solicitações</span>
            </div>

            <div className="dashboard__grid">
              {STATUS_CARDS.map((card) => (
                <Link
                  key={card.key}
                  to={`/admin/cadastros?status=${card.key}`}
                  className="stat-card"
                >
                  <span className="stat-card__icon">{card.icon}</span>
                  <span className="stat-card__count">{stats[card.key] ?? 0}</span>
                  <span className="stat-card__label">{card.label}</span>
                </Link>
              ))}
            </div>

            <div className="dashboard__actions">
              <Link to="/admin/cadastros" className="btn btn--primary">
                Ver Todos os Cadastros →
              </Link>
            </div>
          </>
        )}
      </div>
    </AdminLayout>
  );
}

const STATUS_CARDS = [
  { key: 'pending_payment', label: STATUS_LABELS.pending_payment, icon: '💳' },
  { key: 'payment_review', label: STATUS_LABELS.payment_review, icon: '🔍' },
  { key: 'payment_approved', label: STATUS_LABELS.payment_approved, icon: '✅' },
  { key: 'card_production', label: STATUS_LABELS.card_production, icon: '🖨️' },
  { key: 'card_delivered', label: STATUS_LABELS.card_delivered, icon: '📦' },
  { key: 'active', label: STATUS_LABELS.active, icon: '🎓' },
];
