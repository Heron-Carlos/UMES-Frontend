import './FormField.css';

export default function FormField({
  label,
  required,
  error,
  children,
  hint,
}) {
  return (
    <div className="field">
      {label && (
        <label className={`field__label ${required ? 'field__label--required' : ''}`}>
          {label}
        </label>
      )}
      {children}
      {hint && !error && <span className="field__hint">{hint}</span>}
      {error && <span className="field__error">{error}</span>}
    </div>
  );
}
