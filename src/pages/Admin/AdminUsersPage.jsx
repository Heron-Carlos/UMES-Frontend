import { useState } from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import toast from 'react-hot-toast';
import { useForm } from 'react-hook-form';
import { Loader2, Plus, X } from 'lucide-react';
import AdminLayout from './components/AdminLayout';
import { listAdmins, createAdmin, removeAdmin } from '../../services/admin.service';
import { useAdminAuth } from '../../context/AdminAuthContext';
import { formatDateTime } from '../../utils/formatters';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';

export default function AdminUsersPage() {
  const { admin: currentAdmin } = useAdminAuth();
  const queryClient = useQueryClient();
  const [showForm, setShowForm] = useState(false);

  const { data: admins, isLoading } = useQuery({
    queryKey: ['admins'],
    queryFn: listAdmins,
  });

  const createMutation = useMutation({
    mutationFn: createAdmin,
    onSuccess: () => {
      toast.success('Administrador criado com sucesso!');
      queryClient.invalidateQueries(['admins']);
      setShowForm(false);
      reset();
    },
    onError: (err) => {
      toast.error(err.response?.data?.message || 'Erro ao criar administrador.');
    },
  });

  const removeMutation = useMutation({
    mutationFn: removeAdmin,
    onSuccess: () => {
      toast.success('Administrador removido.');
      queryClient.invalidateQueries(['admins']);
    },
    onError: (err) => {
      toast.error(err.response?.data?.message || 'Erro ao remover administrador.');
    },
  });

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm();

  const onSubmit = (data) => {
    createMutation.mutate(data);
  };

  const handleRemove = (id, name) => {
    if (!window.confirm(`Remover o administrador "${name}"?`)) return;
    removeMutation.mutate(id);
  };

  return (
    <AdminLayout>
      <div className="space-y-6">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h1 className="text-2xl font-semibold tracking-tight">Administradores</h1>
            <p className="mt-1 text-sm text-[var(--color-muted-foreground)]">
              Gerencie contas com acesso ao painel.
            </p>
          </div>
          <Button
            variant={showForm ? 'outline' : 'default'}
            size="sm"
            onClick={() => setShowForm((v) => !v)}
          >
            {showForm ? <X /> : <Plus />}
            {showForm ? 'Cancelar' : 'Novo Admin'}
          </Button>
        </div>

        {showForm && (
          <Card>
            <CardHeader>
              <CardTitle className="text-base">Novo Administrador</CardTitle>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleSubmit(onSubmit)} className="grid gap-4 md:grid-cols-3">
                <div className="space-y-2">
                  <Label htmlFor="name">Nome</Label>
                  <Input
                    id="name"
                    {...register('name', { required: 'Nome obrigatório.' })}
                  />
                  {errors.name && (
                    <p className="text-xs text-red-600">{errors.name.message}</p>
                  )}
                </div>
                <div className="space-y-2">
                  <Label htmlFor="email">Email</Label>
                  <Input
                    id="email"
                    type="email"
                    {...register('email', { required: 'Email obrigatório.' })}
                  />
                  {errors.email && (
                    <p className="text-xs text-red-600">{errors.email.message}</p>
                  )}
                </div>
                <div className="space-y-2">
                  <Label htmlFor="password">Senha</Label>
                  <Input
                    id="password"
                    type="password"
                    {...register('password', {
                      required: 'Senha obrigatória.',
                      minLength: { value: 8, message: 'Mínimo 8 caracteres.' },
                    })}
                  />
                  {errors.password && (
                    <p className="text-xs text-red-600">{errors.password.message}</p>
                  )}
                </div>
                <div className="md:col-span-3">
                  <Button type="submit" isLoading={createMutation.isPending}>
                    Criar Administrador
                  </Button>
                </div>
              </form>
            </CardContent>
          </Card>
        )}

        {isLoading && (
          <div className="flex justify-center py-16">
            <Loader2 className="h-8 w-8 animate-spin text-[var(--color-muted-foreground)]" />
          </div>
        )}

        {admins && (
          <Card className="overflow-hidden py-0">
            <Table>
              <TableHeader>
                <TableRow className="bg-zinc-50/80 hover:bg-zinc-50/80">
                  <TableHead>Nome</TableHead>
                  <TableHead>Email</TableHead>
                  <TableHead>Criado em</TableHead>
                  <TableHead className="text-right">Ações</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {admins.map((admin) => (
                  <TableRow key={admin.id}>
                    <TableCell>
                      <div className="flex items-center gap-2 font-medium">
                        {admin.name}
                        {admin.id === currentAdmin?.id && (
                          <Badge variant="secondary">você</Badge>
                        )}
                      </div>
                    </TableCell>
                    <TableCell className="text-[var(--color-muted-foreground)]">
                      {admin.email}
                    </TableCell>
                    <TableCell className="text-[var(--color-muted-foreground)]">
                      {formatDateTime(admin.created_at)}
                    </TableCell>
                    <TableCell className="text-right">
                      {admin.id !== currentAdmin?.id && (
                        <Button
                          variant="destructive"
                          size="sm"
                          isLoading={removeMutation.isPending}
                          onClick={() => handleRemove(admin.id, admin.name)}
                        >
                          Remover
                        </Button>
                      )}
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
