export const ORG_INFO = {
  name: 'UMES Betim',
  cnpj: '28.792.827/0001-02',
  cnpjDigits: '28792827000102',
  email: 'umessbetim@gmail.com',
  teamEmails: [
    { name: 'Mayra', email: 'mayraacademico44@gmail.com' },
    { name: 'Sammy', email: 'samara.sammy007@gmail.com' },
  ],
  cardPrice: '40.00',
  cardPriceLabel: 'R$ 40,00',
};

export const STATUS_LABELS = {
  pending_payment: 'Aguardando Pagamento',
  payment_review: 'Em Análise',
  payment_approved: 'Pagamento Aprovado',
  card_production: 'Carteirinha em Produção',
  card_delivered: 'Carteirinha Entregue',
  active: 'Ativa',
};

export const STATUS_COLORS = {
  pending_payment: 'badge--warning',
  payment_review: 'badge--info',
  payment_approved: 'badge--success-light',
  card_production: 'badge--primary',
  card_delivered: 'badge--secondary',
  active: 'badge--success',
};

export const GENDER_OPTIONS = [
  { value: 'homem_cis', label: 'Homem Cis' },
  { value: 'mulher_cis', label: 'Mulher Cis' },
  { value: 'homem_trans', label: 'Homem Trans' },
  { value: 'mulher_trans', label: 'Mulher Trans' },
  { value: 'nao_especificado', label: 'Não especificado' },
];

export const EDUCATION_OPTIONS = [
  { value: 'infantil', label: 'Infantil' },
  { value: 'fundamental', label: 'Fundamental' },
  { value: 'medio', label: 'Médio' },
  { value: 'tecnico', label: 'Técnico' },
  { value: 'superior', label: 'Superior' },
  { value: 'pos_graduacao', label: 'Pós-graduação / Especialização' },
  { value: 'mestrado_doutorado', label: 'Mestrado / Doutorado' },
];

export const SHIFT_OPTIONS = [
  { value: 'manha', label: 'Manhã' },
  { value: 'tarde', label: 'Tarde' },
  { value: 'noite', label: 'Noite' },
  { value: 'integral', label: 'Integral' },
];
