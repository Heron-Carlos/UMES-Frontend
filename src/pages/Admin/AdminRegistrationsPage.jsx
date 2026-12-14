import { useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { Link, useSearchParams } from 'react-router-dom';
import toast from 'react-hot-toast';
import { Copy, Loader2, Search } from 'lucide-react';
import AdminLayout from './components/AdminLayout';
import StatusBadge from '@/components/admin/StatusBadge';
import { listRegistrations } from '../../services/admin.service';
import { formatCpf, formatDate, formatPhone } from '../../utils/formatters';
import { STATUS_LABELS, SHIFT_OPTIONS } from '../../utils/constants';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent } from '@/components/ui/card';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { cn } from '@/lib/utils';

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
      <div className="space-y-6">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight">Cadastros</h1>
          <p className="mt-1 text-sm text-[var(--color-muted-foreground)]">
            Gerencie solicitações e acompanhe o status de cada estudante.
          </p>
        </div>

        <Card>
          <CardContent className="space-y-4 p-4 md:p-6">
            <form onSubmit={handleSearch} className="flex flex-col gap-2 sm:flex-row">
              <div className="relative flex-1">
                <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[var(--color-muted-foreground)]" />
                <Input
                  className="pl-9"
                  placeholder="Nome, CPF ou email..."
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                />
              </div>
              <Button type="submit" variant="outline">
                Buscar
              </Button>
            </form>

            <div className="flex flex-wrap gap-2">
              {STATUS_OPTIONS.map((opt) => (
                <Button
                  key={opt.value}
                  type="button"
                  size="sm"
                  variant={status === opt.value ? 'default' : 'outline'}
                  className={cn(status !== opt.value && 'bg-transparent')}
                  onClick={() => handleStatusFilter(opt.value)}
                >
                  {opt.label}
                </Button>
              ))}
            </div>
          </CardContent>
        </Card>

        {isLoading && (
          <div className="flex justify-center py-16">
            <Loader2 className="h-8 w-8 animate-spin text-[var(--color-muted-foreground)]" />
          </div>
        )}

        {data && (
          <div className="space-y-4">
            <p className="text-sm text-[var(--color-muted-foreground)]">
              {data.total} cadastro{data.total !== 1 ? 's' : ''} encontrado
              {data.total !== 1 ? 's' : ''}
            </p>

            <Card className="overflow-hidden py-0">
              <Table>
                <TableHeader>
                  <TableRow className="bg-zinc-50/80 hover:bg-zinc-50/80">
                    <TableHead>Nome</TableHead>
                    <TableHead>CPF</TableHead>
                    <TableHead>Escola</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead>Data</TableHead>
                    <TableHead className="text-right">Ações</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {data.registrations.map((reg) => (
                    <TableRow key={reg.id}>
                      <TableCell>
                        <div className="font-medium">{reg.name}</div>
                        <div className="text-xs text-[var(--color-muted-foreground)]">
                          {reg.email}
                        </div>
                      </TableCell>
                      <TableCell className="font-mono text-xs">{formatCpf(reg.cpf)}</TableCell>
                      <TableCell>
                        <div>{reg.school_name}</div>
                        <div className="text-xs text-[var(--color-muted-foreground)]">
                          {reg.grade} — {reg.shift}
                        </div>
                      </TableCell>
                      <TableCell>
                        <StatusBadge status={reg.status} />
                      </TableCell>
                      <TableCell className="text-[var(--color-muted-foreground)]">
                        {formatDate(reg.created_at)}
                      </TableCell>
                      <TableCell>
                        <div className="flex justify-end gap-2">
                          <Button
                            variant="outline"
                            size="sm"
                            onClick={() => copyStudentInfo(reg)}
                          >
                            <Copy />
                            Copiar
                          </Button>
                          <Link
                            to={`/admin/cadastros/${reg.id}`}
                            className="inline-flex h-9 items-center justify-center rounded-md bg-[var(--color-secondary)] px-3 text-xs font-medium text-[var(--color-secondary-foreground)] transition-colors hover:bg-[#e4e4e7]"
                          >
                            Ver
                          </Link>
                        </div>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </Card>

            {totalPages > 1 && (
              <div className="flex items-center justify-center gap-4">
                <Button
                  variant="outline"
                  size="sm"
                  disabled={page <= 1}
                  onClick={() => setSearchParams({ page: String(page - 1), status })}
                >
                  Anterior
                </Button>
                <span className="text-sm text-[var(--color-muted-foreground)]">
                  Página {page} de {totalPages}
                </span>
                <Button
                  variant="outline"
                  size="sm"
                  disabled={page >= totalPages}
                  onClick={() => setSearchParams({ page: String(page + 1), status })}
                >
                  Próxima
                </Button>
              </div>
            )}
          </div>
        )}
      </div>
    </AdminLayout>
  );
}
