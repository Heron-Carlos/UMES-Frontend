import { useState } from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import toast from 'react-hot-toast';
import AdminLayout from './components/AdminLayout';
import Button from '../../components/common/Button';
import FormField from '../../components/common/FormField';
import { useForm } from 'react-hook-form';
import { listAdmins, createAdmin, removeAdmin } from '../../services/admin.service';
import { useAdminAuth } from '../../context/AdminAuthContext';
import { formatDateTime } from '../../utils/formatters';
import './AdminUsersPage.css';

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

  const { register, handleSubmit, reset, formState: { errors } } = useForm();

  const onSubmit = (data) => {
    createMutation.mutate(data);
  };

  const handleRemove = (id, name) => {
    if (!window.confirm(`Remover o administrador "${name}"?`)) return;
    removeMutation.mutate(id);
  };

  return (
    <AdminLayout>
      <div className="users-page">
        <div className="users-page__header">
          <h1 className="users-page__title">Administradores</h1>
          <Button variant="primary" size="sm" onClick={() => setShowForm((v) => !v)}>
            {showForm ? 'Cancelar' : '+ Novo Admin'}
          </Button>
        </div>

        {showForm && (
          <div className="card users-page__form">
            <h2 className="users-page__form-title">Novo Administrador</h2>
            <form onSubmit={handleSubmit(onSubmit)} className="users-page__fields">
              <FormField label="Nome" required error={errors.name?.message}>
                <input
                  className={`field__input ${errors.name ? 'field__input--error' : ''}`}
                  {...register('name', { required: 'Nome obrigatório.' })}
                />
              </FormField>
              <FormField label="Email" required error={errors.email?.message}>
                <input
                  type="email"
                  className={`field__input ${errors.email ? 'field__input--error' : ''}`}
                  {...register('email', { required: 'Email obrigatório.' })}
                />
              </FormField>
              <FormField label="Senha" required error={errors.password?.message}>
                <input
                  type="password"
                  className={`field__input ${errors.password ? 'field__input--error' : ''}`}
                  {...register('password', {
                    required: 'Senha obrigatória.',
                    minLength: { value: 8, message: 'Mínimo 8 caracteres.' },
                  })}
                />
              </FormField>
              <Button type="submit" variant="primary" isLoading={createMutation.isPending}>
                Criar Administrador
              </Button>
            </form>
          </div>
        )}

        {isLoading && (
          <div style={{ display: 'flex', justifyContent: 'center', padding: 40 }}>
            <span className="spinner" />
          </div>
        )}

        {admins && (
          <div className="card">
            <table className="users-table">
              <thead>
                <tr>
                  <th>Nome</th>
                  <th>Email</th>
                  <th>Criado em</th>
                  <th></th>
                </tr>
              </thead>
              <tbody>
                {admins.map((admin) => (
                  <tr key={admin.id}>
                    <td className="users-table__name">
                      {admin.name}
                      {admin.id === currentAdmin?.id && (
                        <span className="users-table__you">você</span>
                      )}
                    </td>
                    <td data-label="Email">{admin.email}</td>
                    <td data-label="Criado em">{formatDateTime(admin.created_at)}</td>
                    <td>
                      {admin.id !== currentAdmin?.id && (
                        <Button
                          variant="danger"
                          size="sm"
                          isLoading={removeMutation.isPending}
                          onClick={() => handleRemove(admin.id, admin.name)}
                        >
                          Remover
                        </Button>
                      )}
                    </td>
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
