import { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import toast from 'react-hot-toast';
import { ArrowLeft, Download, ExternalLink, Loader2 } from 'lucide-react';
import AdminLayout from './components/AdminLayout';
import StatusBadge from '@/components/admin/StatusBadge';
import {
  getRegistration,
  updateRegistrationStatus,
  getRegistrationFileUrls,
  setCardCode,
} from '../../services/admin.service';
import { formatCpf, formatDate, formatDateTime } from '../../utils/formatters';
import {
  GENDER_OPTIONS,
  EDUCATION_OPTIONS,
  SHIFT_OPTIONS,
  STATUS_LABELS,
} from '../../utils/constants';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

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

function InfoRow({ label, value }) {
  return (
    <div className="flex flex-col gap-0.5 py-2.5 sm:flex-row sm:items-baseline sm:justify-between sm:gap-4">
      <span className="text-sm text-[var(--color-muted-foreground)]">{label}</span>
      <span className="text-sm font-medium sm:text-right">{value}</span>
    </div>
  );
}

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
        <div className="flex justify-center py-16">
          <Loader2 className="h-8 w-8 animate-spin text-[var(--color-muted-foreground)]" />
        </div>
      </AdminLayout>
    );
  }

  if (!registration) {
    return (
      <AdminLayout>
        <Card>
          <CardContent className="p-6 text-sm text-red-700">
            Cadastro não encontrado.
          </CardContent>
        </Card>
      </AdminLayout>
    );
  }

  const nextOptions = NEXT_STATUS_OPTIONS[registration.status] || [];

  return (
    <AdminLayout>
      <div className="space-y-6">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
          <div className="space-y-3">
            <Button
              variant="ghost"
              size="sm"
              className="-ml-2"
              onClick={() => navigate('/admin/cadastros')}
            >
              <ArrowLeft />
              Voltar
            </Button>
            <div>
              <h1 className="text-2xl font-semibold tracking-tight">{registration.name}</h1>
              <p className="mt-1 text-sm text-[var(--color-muted-foreground)]">
                {registration.email}
              </p>
            </div>
          </div>
          <StatusBadge status={registration.status} />
        </div>

        <div className="grid gap-4 lg:grid-cols-2">
          <Card>
            <CardHeader>
              <CardTitle className="text-base">Dados Pessoais</CardTitle>
            </CardHeader>
            <CardContent className="divide-y divide-[var(--color-border)] pt-0">
              <InfoRow label="Nome Completo" value={registration.name} />
              <InfoRow label="Nome Social" value={registration.social_name || '—'} />
              <InfoRow label="Email" value={registration.email} />
              <InfoRow label="CPF" value={formatCpf(registration.cpf)} />
              <InfoRow label="Telefone" value={registration.phone} />
              <InfoRow label="Data de Nascimento" value={formatDate(registration.birth_date)} />
              <InfoRow label="Gênero" value={getLabel(GENDER_OPTIONS, registration.gender)} />
              <InfoRow
                label="Escolaridade"
                value={getLabel(EDUCATION_OPTIONS, registration.education_level)}
              />
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="text-base">Dados Escolares</CardTitle>
            </CardHeader>
            <CardContent className="divide-y divide-[var(--color-border)] pt-0">
              <InfoRow label="Escola" value={registration.school_name} />
              <InfoRow label="Série / Curso" value={registration.grade} />
              <InfoRow label="Turno" value={getLabel(SHIFT_OPTIONS, registration.shift)} />
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="text-base">Documentos</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              {fileUrls?.photo_url ? (
                <div className="admin-doc-block">
                  <p className="admin-doc-block__label">Foto</p>
                  <img
                    src={fileUrls.photo_url}
                    alt="Foto do estudante"
                    className="admin-doc-block__photo"
                  />
                  <Button variant="primary" size="sm" onClick={handleDownloadPhoto}>
                    <Download />
                    Baixar Foto
                  </Button>
                </div>
              ) : registration.photo_url ? (
                <p className="admin-doc-block__label">Carregando foto...</p>
              ) : null}

              {fileUrls?.document_url && (
                <div className="admin-doc-block">
                  <p className="admin-doc-block__label">Documento Escolar</p>
                  <a
                    href={fileUrls.document_url}
                    target="_blank"
                    rel="noreferrer"
                    className="admin-btn admin-btn--primary admin-btn--sm"
                  >
                    <ExternalLink />
                    Visualizar Documento
                  </a>
                </div>
              )}

              {fileUrls?.payment_proof_url && (
                <div className="admin-doc-block">
                  <p className="admin-doc-block__label">Comprovante de Pagamento</p>
                  <a
                    href={fileUrls.payment_proof_url}
                    target="_blank"
                    rel="noreferrer"
                    className="admin-btn admin-btn--primary admin-btn--sm"
                  >
                    <ExternalLink />
                    Visualizar Comprovante
                  </a>
                </div>
              )}
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="text-base">Ações e Status</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="divide-y divide-[var(--color-border)]">
                <InfoRow
                  label="Status Atual"
                  value={STATUS_LABELS[registration.status]}
                />
                <InfoRow
                  label="Solicitado em"
                  value={formatDateTime(registration.created_at)}
                />
                <InfoRow
                  label="Atualizado em"
                  value={formatDateTime(registration.updated_at)}
                />
                {registration.activated_at && (
                  <InfoRow
                    label="Ativado em"
                    value={formatDateTime(registration.activated_at)}
                  />
                )}
              </div>

              {registration.card_code ? (
                <div className="space-y-2">
                  <p className="text-sm text-[var(--color-muted-foreground)]">
                    Código da Carteirinha
                  </p>
                  <Badge variant="outline" className="font-mono text-sm">
                    {registration.card_code}
                  </Badge>
                </div>
              ) : null}

              {(registration.status === 'card_production' ||
                registration.status === 'card_delivered') && (
                <div className="space-y-3 rounded-lg border border-[var(--color-border)] bg-zinc-50 p-4">
                  <Label htmlFor="cardCode">
                    {registration.card_code
                      ? 'Alterar Código da Carteirinha'
                      : 'Definir Código da Carteirinha'}
                  </Label>
                  <Input
                    id="cardCode"
                    placeholder="Ex: UMES-2024-0001"
                    value={cardCodeInput}
                    onChange={(e) => setCardCodeInput(e.target.value.toUpperCase())}
                    maxLength={20}
                    className="font-mono"
                  />
                  <Button
                    isLoading={cardCodeMutation.isPending}
                    disabled={!cardCodeInput.trim()}
                    onClick={() => cardCodeMutation.mutate(cardCodeInput.trim())}
                  >
                    Salvar Código da Carteirinha
                  </Button>
                </div>
              )}

              {registration.admin_notes && (
                <div className="space-y-2">
                  <p className="text-sm text-[var(--color-muted-foreground)]">Observações</p>
                  <p className="rounded-md border border-[var(--color-border)] bg-zinc-50 p-3 text-sm">
                    {registration.admin_notes}
                  </p>
                </div>
              )}

              {nextOptions.length > 0 && (
                <>
                  <Separator />
                  <div className="space-y-3">
                    <div className="space-y-2">
                      <Label htmlFor="notes">Observações (opcional)</Label>
                      <Textarea
                        id="notes"
                        rows={3}
                        value={adminNotes}
                        onChange={(e) => setAdminNotes(e.target.value)}
                        placeholder="Adicione uma observação sobre este cadastro..."
                      />
                    </div>
                    <div className="flex flex-wrap gap-2">
                      {nextOptions.map((opt) => (
                        <Button
                          key={opt.value}
                          variant={opt.value.includes('pending') ? 'outline' : 'default'}
                          isLoading={mutation.isPending}
                          onClick={() => handleStatusUpdate(opt.value)}
                        >
                          {opt.label}
                        </Button>
                      ))}
                    </div>
                  </div>
                </>
              )}
            </CardContent>
          </Card>
        </div>
      </div>
    </AdminLayout>
  );
}
