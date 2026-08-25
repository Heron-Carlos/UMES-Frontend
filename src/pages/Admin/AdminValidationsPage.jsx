import { useQuery } from '@tanstack/react-query';
import { listValidations } from '../../services/admin.service';
import AdminLayout from './components/AdminLayout';
import './AdminValidationsPage.css';

const formatDateTime = (iso) => {
  if (!iso) return '—';
  return new Intl.DateTimeFormat('pt-BR', {
    day: '2-digit',
    month: '2-digit',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  }).format(new Date(iso));
};

const formatCpf = (cpf) => {
  if (!cpf) return '—';
  const c = cpf.replace(/\D/g, '');
  return c.replace(/(\d{3})(\d{3})(\d{3})(\d{2})/, '$1.$2.$3-$4');
};

export default function AdminValidationsPage() {
  const { data, isLoading, isError } = useQuery({
    queryKey: ['admin-validations'],
    queryFn: () => listValidations({ page: 1, limit: 50 }),
  });

  return (
    <AdminLayout>
      <div className="admin-page">
        <div className="admin-page__header">
          <div>
            <h1 className="admin-page__title">Validações</h1>
            <p className="admin-page__description">
              Histórico de consultas de carteirinha realizadas pelo site.
            </p>
          </div>
          <div className="admin-validations__total">
            {data && (
              <span className="admin-validations__count">{data.total} validações</span>
            )}
          </div>
        </div>

        {isLoading && (
          <div className="admin-page__loading">
            <span className="spinner" />
            Carregando validações...
          </div>
        )}

        {isError && (
          <div className="admin-page__error">
            Erro ao carregar validações. Tente novamente.
          </div>
        )}

        {data && data.validations.length === 0 && (
          <div className="admin-page__empty">
            <p>Nenhuma validação registrada ainda.</p>
            <p className="admin-page__empty-hint">
              As validações aparecem aqui quando alguém consulta uma carteirinha ativa pelo site.
            </p>
          </div>
        )}

        {data && data.validations.length > 0 && (
          <div className="table-wrapper">
            <table className="table">
              <thead>
                <tr>
                  <th>Estudante</th>
                  <th>CPF</th>
                  <th>Instituição</th>
                  <th>Série</th>
                  <th>Data / Hora</th>
                  <th>IP</th>
                </tr>
              </thead>
              <tbody>
                {data.validations.map((v) => (
                  <tr key={v.id}>
                    <td className="table__name">{v.registrations?.name || '—'}</td>
                    <td data-label="CPF" className="table__mono">{formatCpf(v.registrations?.cpf)}</td>
                    <td data-label="Escola">{v.registrations?.school_name || '—'}</td>
                    <td data-label="Série">{v.registrations?.grade || '—'}</td>
                    <td data-label="Data" className="table__mono">{formatDateTime(v.validated_at)}</td>
                    <td data-label="IP" className="table__ip">{v.ip_address || '—'}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </AdminLayout>
  );
}
