import { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import toast from 'react-hot-toast';
import AdminLayout from './components/AdminLayout';
import StatusBadge from '../../components/common/StatusBadge';
import Button from '../../components/common/Button';
import { getRegistration, updateRegistrationStatus, getRegistrationFileUrls, setCardCode } from '../../services/admin.service';
import { formatCpf, formatDate, formatDateTime } from '../../utils/formatters';
import { GENDER_OPTIONS, EDUCATION_OPTIONS, SHIFT_OPTIONS, STATUS_LABELS } from '../../utils/constants';
import './AdminRegistrationDetailPage.css';

const NEXT_STATUS_OPTIONS = {
  pending_payment: [],
  payment_review: [
    { value: 'payment_approved', label: 'Aprovar Pagamento' },
    { value: 'pending_payment', label: 'Devolver para Aguardando' },
  ],
  payment_approved: [{ value: 'card_production', label: 'Iniciar Produção' }],
  card_production: [{ value: 'card_delivered', label: 'Marcar como Entregue' }],
  card_delivered: [],
  active: [],
};

export default function AdminRegistrationDetailPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const queryClient = useQueryClient();
  const [adminNotes, setAdminNotes] = useState('');
  const [cardCodeInput, setCardCodeInput] = useState('');

  const { data: registration, isLoading } = useQuery({
    queryKey: ['registration', id],
    queryFn: () => getRegistration(id),
  });

  const { data: fileUrls } = useQuery({
    queryKey: ['registration-files', id],
    queryFn: () => getRegistrationFileUrls(id),
    enabled: !!registration,
    staleTime: 50 * 60 * 1000,
  });

  const mutation = useMutation({
    mutationFn: ({ status, notes }) => updateRegistrationStatus(id, status, notes),
    onSuccess: () => {
      toast.success('Status atualizado com sucesso!');
      queryClient.invalidateQueries(['registration', id]);
      queryClient.invalidateQueries(['registrations']);
      queryClient.invalidateQueries(['dashboardStats']);
    },
    onError: (err) => {
      toast.error(err.response?.data?.message || 'Erro ao atualizar status.');
    },
  });

  const cardCodeMutation = useMutation({
    mutationFn: (code) => setCardCode(id, code),
    onSuccess: () => {
      toast.success('Código da carteirinha salvo com sucesso.');
      queryClient.invalidateQueries(['registration', id]);
      queryClient.invalidateQueries(['registrations']);
      setCardCodeInput('');
    },
    onError: (err) => {
      toast.error(err.response?.data?.message || 'Erro ao salvar código.');
    },
  });

  const handleStatusUpdate = (status) => {
    mutation.mutate({ status, notes: adminNotes });
  };

  const getLabel = (options, value) => options.find((o) => o.value === value)?.label || value;

  const handleDownloadPhoto = async () => {
    const url = fileUrls?.photo_url;
    if (!url) return;
    try {
      const response = await fetch(url);
      const blob = await response.blob();
      const blobUrl = URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = blobUrl;
      link.download = `foto-${registration.cpf}.jpg`;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      URL.revokeObjectURL(blobUrl);
    } catch {
      window.open(url, '_blank');
    }
  };

  if (isLoading) {
    return (
      <AdminLayout>
        <div style={{ display: 'flex', justifyContent: 'center', padding: 60 }}>
          <span className="spinner" style={{ width: 40, height: 40 }} />
        </div>
      </AdminLayout>
    );
  }

  if (!registration) {
    return (
      <AdminLayout>
        <div className="alert alert--error">Cadastro não encontrado.</div>
      </AdminLayout>
    );
  }

  const nextOptions = NEXT_STATUS_OPTIONS[registration.status] || [];

  return (
    <AdminLayout>
      <div className="detail-page">
        <div className="detail-page__header">
          <div>
            <Button variant="ghost" size="sm" onClick={() => navigate('/admin/cadastros')}>
              ← Voltar
            </Button>
            <h1 className="detail-page__title">{registration.name}</h1>
          </div>
          <StatusBadge status={registration.status} />
        </div>

        <div className="detail-page__grid">
          <section className="card detail-section">
            <h2 className="detail-section__title">Dados Pessoais</h2>
            <InfoRow label="Nome Completo" value={registration.name} />
            <InfoRow label="Nome Social" value={registration.social_name || '—'} />
            <InfoRow label="Email" value={registration.email} />
            <InfoRow label="CPF" value={formatCpf(registration.cpf)} />
            <InfoRow label="Telefone" value={registration.phone} />
            <InfoRow label="Data de Nascimento" value={formatDate(registration.birth_date)} />
            <InfoRow label="Gênero" value={getLabel(GENDER_OPTIONS, registration.gender)} />
            <InfoRow label="Escolaridade" value={getLabel(EDUCATION_OPTIONS, registration.education_level)} />
          </section>

          <section className="card detail-section">
            <h2 className="detail-section__title">Dados Escolares</h2>
            <InfoRow label="Escola" value={registration.school_name} />
            <InfoRow label="Série / Curso" value={registration.grade} />
            <InfoRow label="Turno" value={getLabel(SHIFT_OPTIONS, registration.shift)} />
          </section>

          <section className="card detail-section">
            <h2 className="detail-section__title">Documentos</h2>
            {fileUrls?.photo_url ? (
              <div className="detail-section__doc">
                <p className="detail-section__doc-label">Foto</p>
                <img src={fileUrls.photo_url} alt="Foto do estudante" className="detail-section__photo" />
                <button
                  type="button"
                  className="btn btn--outline btn--sm detail-section__photo-download"
                  onClick={handleDownloadPhoto}
                  title="Baixar foto original"
                >
                  ⬇ Baixar Foto
                </button>
              </div>
            ) : registration.photo_url ? (
              <div className="detail-section__doc">
                <p className="detail-section__doc-label">Foto</p>
                <p className="detail-section__doc-loading">Carregando foto...</p>
              </div>
            ) : null}
            {fileUrls?.document_url && (
              <div className="detail-section__doc">
                <p className="detail-section__doc-label">Documento Escolar</p>
                <a href={fileUrls.document_url} target="_blank" rel="noreferrer" className="btn btn--outline btn--sm">
                  Visualizar Documento
                </a>
              </div>
            )}
            {fileUrls?.payment_proof_url && (
              <div className="detail-section__doc">
                <p className="detail-section__doc-label">Comprovante de Pagamento</p>
                <a href={fileUrls.payment_proof_url} target="_blank" rel="noreferrer" className="btn btn--outline btn--sm">
                  Visualizar Comprovante
                </a>
              </div>
            )}
          </section>

          <section className="card detail-section">
            <h2 className="detail-section__title">Ações e Status</h2>
            <InfoRow label="Status Atual" value={STATUS_LABELS[registration.status]} />
            <InfoRow label="Solicitado em" value={formatDateTime(registration.created_at)} />
            <InfoRow label="Atualizado em" value={formatDateTime(registration.updated_at)} />
            {registration.activated_at && (
              <InfoRow label="Ativado em" value={formatDateTime(registration.activated_at)} />
            )}

            {/* Código da carteirinha */}
            {registration.card_code ? (
              <div className="detail-section__code-display">
                <p className="detail-section__doc-label">Código da Carteirinha</p>
                <span className="detail-section__code-badge">{registration.card_code}</span>
              </div>
            ) : null}

            {(registration.status === 'card_production' || registration.status === 'card_delivered') && (
              <div className="detail-section__card-code">
                <p className="detail-section__doc-label">
                  {registration.card_code ? 'Alterar Código da Carteirinha' : 'Definir Código da Carteirinha'}
                </p>
                <div className="detail-section__card-code-row">
                  <input
                    className="field__input detail-section__card-code-input"
                    placeholder="Ex: UMES-2024-0001"
                    value={cardCodeInput}
                    onChange={(e) => setCardCodeInput(e.target.value.toUpperCase())}
                    maxLength={20}
                  />
                </div>
                <Button
                  variant="primary"
                  isLoading={cardCodeMutation.isPending}
                  disabled={!cardCodeInput.trim()}
                  onClick={() => cardCodeMutation.mutate(cardCodeInput.trim())}
                >
                  Salvar Código da Carteirinha
                </Button>
              </div>
            )}

            {registration.admin_notes && (
              <div className="detail-section__notes">
                <p className="detail-section__doc-label">Observações</p>
                <p>{registration.admin_notes}</p>
              </div>
            )}

            {nextOptions.length > 0 && (
              <div className="detail-section__actions">
                <div className="field">
                  <label className="field__label">Observações (opcional)</label>
                  <textarea
                    className="field__input detail-section__textarea"
                    rows={3}
                    value={adminNotes}
                    onChange={(e) => setAdminNotes(e.target.value)}
                    placeholder="Adicione uma observação sobre este cadastro..."
                  />
                </div>
                <div className="detail-section__buttons">
                  {nextOptions.map((opt) => (
                    <Button
                      key={opt.value}
                      variant={opt.value.includes('pending') ? 'outline' : 'primary'}
                      isLoading={mutation.isPending}
                      onClick={() => handleStatusUpdate(opt.value)}
                    >
                      {opt.label}
                    </Button>
                  ))}
                </div>
              </div>
            )}
          </section>
        </div>
      </div>
    </AdminLayout>
  );
}

function InfoRow({ label, value }) {
  return (
    <div className="info-row">
      <span className="info-row__label">{label}</span>
      <span className="info-row__value">{value}</span>
    </div>
  );
}
