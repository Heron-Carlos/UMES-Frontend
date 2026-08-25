import { useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { Link, useSearchParams } from 'react-router-dom';
import toast from 'react-hot-toast';
import AdminLayout from './components/AdminLayout';
import StatusBadge from '../../components/common/StatusBadge';
import Button from '../../components/common/Button';
import { listRegistrations } from '../../services/admin.service';
import { formatCpf, formatDate, formatPhone } from '../../utils/formatters';
import { STATUS_LABELS, SHIFT_OPTIONS } from '../../utils/constants';
import './AdminRegistrationsPage.css';

const STATUS_OPTIONS = [
  { value: '', label: 'Todos' },
  ...Object.entries(STATUS_LABELS).map(([value, label]) => ({ value, label })),
];

const copyStudentInfo = (reg) => {
  const shiftLabel = SHIFT_OPTIONS.find((o) => o.value === reg.shift)?.label || reg.shift;
  const statusLabel = STATUS_LABELS[reg.status] || reg.status;

  const lines = [
    `Nome: ${reg.name}`,
    `Email: ${reg.email}`,
    `CPF: ${formatCpf(reg.cpf)}`,
    reg.phone ? `Telefone: ${formatPhone(reg.phone)}` : null,
    `Escola: ${reg.school_name}`,
    `Série/Curso: ${reg.grade}`,
    `Turno: ${shiftLabel}`,
    `Status: ${statusLabel}`,
    `Cadastrado em: ${formatDate(reg.created_at)}`,
  ]
    .filter(Boolean)
    .join('\n');

  navigator.clipboard.writeText(lines).then(() => {
    toast.success('Informações copiadas!');
  });
};

export default function AdminRegistrationsPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [search, setSearch] = useState('');
  const page = Number(searchParams.get('page') || 1);
  const status = searchParams.get('status') || '';

  const { data, isLoading, refetch } = useQuery({
    queryKey: ['registrations', page, status, search],
    queryFn: () => listRegistrations({ page, limit: 20, status, search }),
  });

  const handleStatusFilter = (value) => {
    setSearchParams(value ? { status: value, page: '1' } : { page: '1' });
  };

  const handleSearch = (e) => {
    e.preventDefault();
    refetch();
  };

  const totalPages = data ? Math.ceil(data.total / 20) : 1;

  return (
    <AdminLayout>
      <div className="registrations-page">
        <h1 className="registrations-page__title">Cadastros</h1>

        <div className="registrations-page__filters">
          <form onSubmit={handleSearch} className="registrations-page__search">
            <input
              className="field__input"
              placeholder="Nome, CPF ou email..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
            <Button type="submit" variant="outline" size="sm">
              Buscar
            </Button>
          </form>

          <div className="registrations-page__status-filter">
            {STATUS_OPTIONS.map((opt) => (
              <button
                key={opt.value}
                className={`filter-btn ${status === opt.value ? 'filter-btn--active' : ''}`}
                onClick={() => handleStatusFilter(opt.value)}
              >
                {opt.label}
              </button>
            ))}
          </div>
        </div>

        {isLoading && (
          <div className="registrations-page__loading">
            <span className="spinner" />
          </div>
        )}

        {data && (
          <>
            <p className="registrations-page__count">
              {data.total} cadastro{data.total !== 1 ? 's' : ''} encontrado{data.total !== 1 ? 's' : ''}
            </p>

            <div className="registrations-table">
              <table>
                <thead>
                  <tr>
                    <th>Nome</th>
                    <th>CPF</th>
                    <th>Escola</th>
                    <th>Status</th>
                    <th>Data</th>
                    <th></th>
                  </tr>
                </thead>
                <tbody>
                  {data.registrations.map((reg) => (
                    <tr key={reg.id}>
                      <td>
                        <div className="registrations-table__name">{reg.name}</div>
                        <div className="registrations-table__email">{reg.email}</div>
                      </td>
                      <td data-label="CPF">{formatCpf(reg.cpf)}</td>
                      <td data-label="Escola">
                        <span className="registrations-table__school-info">
                          <div>{reg.school_name}</div>
                          <div className="registrations-table__grade">{reg.grade} — {reg.shift}</div>
                        </span>
                      </td>
                      <td data-label="Status"><StatusBadge status={reg.status} /></td>
                      <td data-label="Data">{formatDate(reg.created_at)}</td>
                      <td>
                        <div className="registrations-table__actions">
                          <button
                            className="registrations-table__copy-btn"
                            onClick={() => copyStudentInfo(reg)}
                            title="Copiar informações do estudante"
                          >
                            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                              <rect x="9" y="9" width="13" height="13" rx="2" ry="2"/>
                              <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/>
                            </svg>
                            Copiar
                          </button>
                          <Link
                            to={`/admin/cadastros/${reg.id}`}
                            className="btn btn--outline btn--sm"
                          >
                            Ver
                          </Link>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {totalPages > 1 && (
              <div className="registrations-page__pagination">
                <Button
                  variant="outline"
                  size="sm"
                  disabled={page <= 1}
                  onClick={() => setSearchParams({ page: String(page - 1), status })}
                >
                  ← Anterior
                </Button>
                <span>Página {page} de {totalPages}</span>
                <Button
                  variant="outline"
                  size="sm"
                  disabled={page >= totalPages}
                  onClick={() => setSearchParams({ page: String(page + 1), status })}
                >
                  Próxima →
                </Button>
              </div>
            )}
          </>
        )}
      </div>
    </AdminLayout>
  );
}
