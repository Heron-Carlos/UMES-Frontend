import { useForm, useController } from 'react-hook-form';
import { useRef, useState } from 'react';
import FormField from '../../../components/common/FormField';
import Button from '../../../components/common/Button';
import { formatCpf, formatPhone } from '../../../utils/formatters';
import { validateCpf } from '../../../utils/validators';
import { GENDER_OPTIONS, EDUCATION_OPTIONS } from '../../../utils/constants';
import './Step.css';

function DateInput({ control, name, rules, hasError }) {
  const { field } = useController({ name, control, rules });

  const initParts = () => {
    if (!field.value) return { day: '', month: '', year: '' };
    const [y, m, d] = field.value.split('-');
    return { day: d || '', month: m || '', year: y || '' };
  };

  const [parts, setParts] = useState(initParts);
  const monthRef = useRef(null);
  const yearRef  = useRef(null);

  const sync = (next) => {
    const { day, month, year } = next;
    const iso = (day.length === 2 && month.length === 2 && year.length === 4)
      ? `${year}-${month}-${day}`
      : '';
    field.onChange(iso);
  };

  const handleDay = (e) => {
    const v = e.target.value.replace(/\D/g, '').slice(0, 2);
    const next = { ...parts, day: v };
    setParts(next);
    sync(next);
    if (v.length === 2) monthRef.current?.focus();
  };

  const handleMonth = (e) => {
    const v = e.target.value.replace(/\D/g, '').slice(0, 2);
    const next = { ...parts, month: v };
    setParts(next);
    sync(next);
    if (v.length === 2) yearRef.current?.focus();
  };

  const handleYear = (e) => {
    const v = e.target.value.replace(/\D/g, '').slice(0, 4);
    const next = { ...parts, year: v };
    setParts(next);
    sync(next);
  };

  const cls = `date-input__part${hasError ? ' date-input__part--error' : ''}`;

  return (
    <div className={`date-input${hasError ? ' date-input--error' : ''}`}>
      <input
        className={cls}
        placeholder="DD"
        inputMode="numeric"
        maxLength={2}
        value={parts.day}
        onChange={handleDay}
      />
      <span className="date-input__sep">/</span>
      <input
        ref={monthRef}
        className={cls}
        placeholder="MM"
        inputMode="numeric"
        maxLength={2}
        value={parts.month}
        onChange={handleMonth}
      />
      <span className="date-input__sep">/</span>
      <input
        ref={yearRef}
        className={`${cls} date-input__part--year`}
        placeholder="AAAA"
        inputMode="numeric"
        maxLength={4}
        value={parts.year}
        onChange={handleYear}
      />
    </div>
  );
}

export default function PersonalDataStep({ registration }) {
  const { formData, updateFormData, nextStep } = registration;

  const {
    register,
    handleSubmit,
    setValue,
    control,
    formState: { errors },
  } = useForm({ defaultValues: formData });

  const onSubmit = (data) => {
    updateFormData(data);
    nextStep();
  };

  const handleCpfChange = (e) => setValue('cpf', formatCpf(e.target.value));
  const handlePhoneChange = (e) => setValue('phone', formatPhone(e.target.value));

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="step">
      <h2 className="step__title">Dados Pessoais</h2>

      <div className="step__fields">
        <div className="grid-2">
          <FormField label="Nome Completo" required error={errors.name?.message}>
            <input
              className={`field__input ${errors.name ? 'field__input--error' : ''}`}
              placeholder="Seu nome completo"
              {...register('name', { required: 'Nome obrigatório.' })}
            />
          </FormField>

          <FormField label="Nome Social" error={errors.social_name?.message}>
            <input
              className="field__input"
              placeholder="Opcional"
              {...register('social_name')}
            />
          </FormField>
        </div>

        <div className="grid-2">
          <FormField label="Email" required error={errors.email?.message}>
            <input
              type="email"
              className={`field__input ${errors.email ? 'field__input--error' : ''}`}
              placeholder="seu@email.com"
              {...register('email', {
                required: 'Email obrigatório.',
                pattern: { value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/, message: 'Email inválido.' },
              })}
            />
          </FormField>

          <FormField label="CPF" required error={errors.cpf?.message}>
            <input
              className={`field__input ${errors.cpf ? 'field__input--error' : ''}`}
              placeholder="000.000.000-00"
              maxLength={14}
              {...register('cpf', {
                required: 'CPF obrigatório.',
                validate: (v) => validateCpf(v) || 'CPF inválido.',
                onChange: handleCpfChange,
              })}
            />
          </FormField>
        </div>

        <div className="grid-2">
          <FormField label="Celular" required error={errors.phone?.message}>
            <input
              className={`field__input ${errors.phone ? 'field__input--error' : ''}`}
              placeholder="(31) 99999-9999"
              maxLength={15}
              {...register('phone', {
                required: 'Celular obrigatório.',
                onChange: handlePhoneChange,
              })}
            />
          </FormField>

          <FormField label="Data de Nascimento" required error={errors.birth_date?.message}>
            <DateInput
              control={control}
              name="birth_date"
              hasError={!!errors.birth_date}
              rules={{
                required: 'Data de nascimento obrigatória.',
                validate: (v) => (v && v.length === 10) || 'Data inválida.',
              }}
            />
          </FormField>
        </div>

        <FormField label="Gênero" required error={errors.gender?.message}>
          <select
            className={`field__select ${errors.gender ? 'field__select--error' : ''}`}
            {...register('gender', { required: 'Gênero obrigatório.' })}
          >
            <option value="">Selecione</option>
            {GENDER_OPTIONS.map((opt) => (
              <option key={opt.value} value={opt.value}>{opt.label}</option>
            ))}
          </select>
        </FormField>

        <FormField label="Escolaridade" required error={errors.education_level?.message}>
          <select
            className={`field__select ${errors.education_level ? 'field__select--error' : ''}`}
            {...register('education_level', { required: 'Escolaridade obrigatória.' })}
          >
            <option value="">Selecione</option>
            {EDUCATION_OPTIONS.map((opt) => (
              <option key={opt.value} value={opt.value}>{opt.label}</option>
            ))}
          </select>
        </FormField>
      </div>

      <div className="step__actions">
        <Button type="submit" variant="primary">
          Continuar →
        </Button>
      </div>
    </form>
  );
}

