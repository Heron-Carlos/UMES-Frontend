import { STATUS_LABELS } from '@/utils/constants';

export default function StatusBadge({ status }) {
  const label = STATUS_LABELS[status] || status;

  return (
    <span className={`admin-badge admin-badge--${status || 'muted'}`}>
      {label}
    </span>
  );
}
