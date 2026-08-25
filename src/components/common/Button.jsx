export default function Button({
  children,
  variant = 'primary',
  size,
  full,
  isLoading,
  ...props
}) {
  const classes = [
    'btn',
    `btn--${variant}`,
    size ? `btn--${size}` : '',
    full ? 'btn--full' : '',
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <button className={classes} disabled={isLoading || props.disabled} {...props}>
      {isLoading && <span className="spinner" style={{ width: 18, height: 18 }} />}
      {children}
    </button>
  );
}
