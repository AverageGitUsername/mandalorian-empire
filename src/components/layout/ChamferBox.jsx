import KarTaBeskar from './KarTaBeskar.jsx';

export function ChamferBox({
  size = 'md',
  variant = 'default',
  className = '',
  innerClassName = '',
  children,
  ...rest
}) {
  const sizeClass = size === 'sm' ? 'chamfer-sm' : size === 'lg' ? 'chamfer-lg' : '';
  const variantClass =
    variant === 'bone' || variant === 'accent'
      ? 'is-bone'
      : variant === 'alert'
        ? 'is-alert'
        : '';

  return (
    <div className={`chamfer-shell ${sizeClass} ${variantClass} ${className}`.trim()} {...rest}>
      <div className={`chamfer-core ${innerClassName}`.trim()}>{children}</div>
    </div>
  );
}

export function TacButton({
  active = false,
  danger = false,
  className = '',
  type = 'button',
  onClick,
  disabled = false,
  title,
  children,
  ...rest
}) {
  const stateClasses = [
    'tac-btn-shell chamfer-sm',
    active ? 'is-active' : '',
    danger ? 'is-danger' : '',
    className
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <div className={stateClasses}>
      <div className="chamfer-core">
        <button
          type={type}
          className="tac-btn"
          onClick={onClick}
          disabled={disabled}
          title={title}
          {...rest}
        >
          {children}
        </button>
      </div>
    </div>
  );
}

export function SectionDivider({ children }) {
  return (
    <div className="divider">
      <KarTaBeskar size={13} className="divider-karta" />
      <span>{children}</span>
    </div>
  );
}
