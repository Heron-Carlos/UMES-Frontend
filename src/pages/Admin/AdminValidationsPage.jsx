import { useQuery } from '@tanstack/react-query';
import { Loader2 } from 'lucide-react';
import { listValidations } from '../../services/admin.service';
import AdminLayout from './components/AdminLayout';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent } from '@/components/ui/card';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';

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
      <div className="space-y-6">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h1 className="text-2xl font-semibold tracking-tight">Validações</h1>
            <p className="mt-1 text-sm text-[var(--color-muted-foreground)]">
              Histórico de consultas de carteirinha realizadas pelo site.
            </p>
          </div>
          {data && (
            <Badge variant="secondary" className="w-fit px-3 py-1 text-sm">
              {data.total} validações
            </Badge>
          )}
        </div>

        {isLoading && (
          <div className="flex items-center justify-center gap-2 py-16 text-sm text-[var(--color-muted-foreground)]">
            <Loader2 className="h-5 w-5 animate-spin" />
            Carregando validações...
          </div>
        )}

        {isError && (
          <Card>
            <CardContent className="p-6 text-sm text-red-700">
              Erro ao carregar validações. Tente novamente.
            </CardContent>
          </Card>
        )}

        {data && data.validations.length === 0 && (
          <Card>
            <CardContent className="space-y-1 p-8 text-center">
              <p className="font-medium">Nenhuma validação registrada ainda.</p>
              <p className="text-sm text-[var(--color-muted-foreground)]">
                As validações aparecem aqui quando alguém consulta uma carteirinha ativa pelo site.
              </p>
            </CardContent>
          </Card>
        )}

        {data && data.validations.length > 0 && (
          <Card className="overflow-hidden py-0">
            <Table>
              <TableHeader>
                <TableRow className="bg-zinc-50/80 hover:bg-zinc-50/80">
                  <TableHead>Estudante</TableHead>
                  <TableHead>CPF</TableHead>
                  <TableHead>Instituição</TableHead>
                  <TableHead>Série</TableHead>
                  <TableHead>Data / Hora</TableHead>
                  <TableHead>IP</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {data.validations.map((v) => (
                  <TableRow key={v.id}>
                    <TableCell className="font-medium">
                      {v.registrations?.name || '—'}
                    </TableCell>
                    <TableCell className="font-mono text-xs">
                      {formatCpf(v.registrations?.cpf)}
                    </TableCell>
                    <TableCell>{v.registrations?.school_name || '—'}</TableCell>
                    <TableCell>{v.registrations?.grade || '—'}</TableCell>
                    <TableCell className="font-mono text-xs text-[var(--color-muted-foreground)]">
                      {formatDateTime(v.validated_at)}
                    </TableCell>
                    <TableCell className="font-mono text-xs text-[var(--color-muted-foreground)]">
                      {v.ip_address || '—'}
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </Card>
        )}
      </div>
    </AdminLayout>
  );
}
