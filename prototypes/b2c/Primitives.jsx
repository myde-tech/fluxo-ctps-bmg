const {
  useState,
  useEffect,
  useRef
} = React;
const Icon = ({
  d,
  size = 20,
  stroke = 2,
  ...rest
}) => <svg viewBox="0 0 24 24" width={size} height={size} fill="none" stroke="currentColor" strokeWidth={stroke} strokeLinecap="round" strokeLinejoin="round" {...rest}>
    {typeof d === 'string' ? <path d={d} /> : d}
  </svg>;
const IcArrowLeft = p => <Icon {...p} d="m15 18-6-6 6-6" />;
const IcChevronLeft = p => <Icon {...p} d="m15 18-6-6 6-6" />;
const IcChevronRight = p => <Icon {...p} d="m9 18 6-6-6-6" />;
const IcChevronDown = p => <Icon {...p} d="m6 9 6 6 6-6" />;
const IcCheck = p => <Icon {...p} d="M20 6 9 17l-5-5" />;
const IcX = p => <Icon {...p} d={<><path d="M18 6 6 18" /><path d="m6 6 12 12" /></>} />;
const IcShieldCheck = p => <Icon {...p} d={<><path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67 0C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1Z" /><path d="m9 12 2 2 4-4" /></>} />;
const IcCalendar = p => <Icon {...p} d={<><rect x="3" y="4" width="18" height="18" rx="2" /><path d="M16 2v4" /><path d="M8 2v4" /><path d="M3 10h18" /></>} />;
const IcWallet = p => <Icon {...p} d={<><path d="M21 12V7a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v10a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-2" /><circle cx="16" cy="12" r="1.2" fill="currentColor" stroke="none" /></>} />;
const IcReceipt = p => <Icon {...p} d={<><path d="M4 2v20l2-1 2 1 2-1 2 1 2-1 2 1 2-1 2 1V2l-2 1-2-1-2 1-2-1-2 1-2-1-2 1Z" /><path d="M8 8h8" /><path d="M8 12h6" /></>} />;
const IcPencil = p => <Icon {...p} d="M17 3a2.85 2.83 0 1 1 4 4L7.5 20.5 2 22l1.5-5.5Z" />;
const IcHelp = p => <Icon {...p} d={<><circle cx="12" cy="12" r="10" /><path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3" /><path d="M12 17h.01" /></>} />;
const IcLoader = p => <Icon {...p} d="M21 12a9 9 0 1 1-9-9" />;
const IcPartyPopper = p => <Icon {...p} d={<><path d="M5.8 11.3 2 22l10.7-3.79" /><path d="M4 3h.01" /><path d="M22 8h.01" /><path d="M15 2h.01" /><path d="M22 20h.01" /><path d="m22 2-2.24.75a2.9 2.9 0 0 0-1.96 3.12c.1.86-.57 1.63-1.45 1.63h-.38c-.86 0-1.6.6-1.76 1.44L14 10" /><path d="m22 13-1.24-.38a2.9 2.9 0 0 0-3.37 1.18c-.44.74-1.4.96-2.11.5L14 14" /><path d="m8 7 .35.35L9 6l.68.68L11 5.29" /></>} />;
const IcSparkles = p => <Icon {...p} d={<><path d="m12 3-1.9 5.8a2 2 0 0 1-1.3 1.3L3 12l5.8 1.9a2 2 0 0 1 1.3 1.3L12 21l1.9-5.8a2 2 0 0 1 1.3-1.3L21 12l-5.8-1.9a2 2 0 0 1-1.3-1.3Z" /><path d="M5 3v4" /><path d="M19 17v4" /><path d="M3 5h4" /><path d="M17 19h4" /></>} />;
const IcShieldOff = p => <Icon {...p} d={<><path d="M19.69 14a6.9 6.9 0 0 0 .31-2V5l-8-3-3.16 1.18" /><path d="M4.73 4.73 4 5v7c0 6 8 10 8 10a20.3 20.3 0 0 0 5.62-4.38" /><path d="m2 2 20 20" /></>} />;
const IcHeart = p => <Icon {...p} d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.29 1.51 4.04 3 5.5l7 7Z" />;
function Button({
  variant = 'default',
  size = 'md',
  className = '',
  block = false,
  style,
  children,
  ...rest
}) {
  const base = {
    fontFamily: 'inherit',
    fontWeight: 500,
    cursor: 'pointer',
    border: '1px solid transparent',
    borderRadius: 6,
    display: 'inline-flex',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    transition: 'all .15s',
    width: block ? '100%' : 'auto'
  };
  const sizes = {
    sm: {
      height: 32,
      padding: '0 12px',
      fontSize: 13
    },
    md: {
      height: 40,
      padding: '0 16px',
      fontSize: 14
    },
    lg: {
      height: 48,
      padding: '0 24px',
      fontSize: 15,
      borderRadius: 10
    },
    xl: {
      height: 56,
      padding: '0 24px',
      fontSize: 15,
      borderRadius: 12
    }
  };
  const variants = {
    default: {
      background: 'var(--tenant-button)',
      color: 'var(--tenant-button-foreground)',
      boxShadow: 'var(--shadow-xs)'
    },
    outline: {
      background: 'var(--background)',
      border: '1px solid var(--border)',
      color: 'var(--foreground)',
      boxShadow: 'var(--shadow-xs)'
    },
    ghost: {
      background: 'transparent',
      color: 'var(--foreground)'
    },
    secondary: {
      background: 'var(--secondary)',
      color: 'var(--secondary-foreground)'
    },
    destructive: {
      background: 'var(--destructive)',
      color: '#fff',
      boxShadow: 'var(--shadow-xs)'
    }
  };
  return <button className={className} style={{
    ...base,
    ...sizes[size],
    ...variants[variant],
    ...style
  }} {...rest}>{children}</button>;
}
let __inputSeq = 0;
function Input({
  label,
  hint,
  error,
  id,
  ...rest
}) {
  const ref = useRef(null);
  if (ref.current === null) {
    __inputSeq += 1;
    ref.current = `in${__inputSeq}`;
  }
  const inputId = id || ref.current;
  const msgId = `${inputId}-msg`;
  const msg = error || hint;
  return <label style={{
    display: 'flex',
    flexDirection: 'column',
    gap: 6
  }} htmlFor={inputId}>
      {label && <span style={{
      fontSize: 14,
      fontWeight: 500,
      color: 'var(--foreground)'
    }}>{label}</span>}
      <input {...rest} id={inputId} aria-invalid={error ? true : undefined} aria-describedby={msg ? msgId : undefined} style={{
      height: 44,
      padding: '0 14px',
      borderRadius: 8,
      border: `1px solid ${error ? 'var(--destructive)' : 'var(--input)'}`,
      background: 'var(--background)',
      fontFamily: 'inherit',
      fontSize: 15,
      color: 'var(--foreground)',
      boxShadow: 'var(--shadow-xs)'
    }} />
      {error && <span id={msgId} role="alert" style={{
      fontSize: 12,
      color: 'var(--destructive)'
    }}>{error}</span>}
      {!error && hint && <span id={msgId} style={{
      fontSize: 12,
      color: 'var(--muted-foreground)'
    }}>{hint}</span>}
    </label>;
}
function Checkbox({
  checked,
  onChange,
  children
}) {
  const toggle = () => onChange(!checked);
  return <label style={{
    display: 'flex',
    gap: 10,
    alignItems: 'flex-start',
    fontSize: 13,
    color: 'var(--muted-foreground)',
    lineHeight: 1.45,
    cursor: 'pointer'
  }}>
      <button type="button" role="checkbox" aria-checked={checked} onClick={toggle} style={{
      width: 18,
      height: 18,
      borderRadius: 4,
      flexShrink: 0,
      marginTop: 1,
      padding: 0,
      appearance: 'none',
      background: checked ? 'var(--tenant-button)' : 'var(--background)',
      border: `1px solid ${checked ? 'var(--tenant-button)' : 'var(--border)'}`,
      display: 'grid',
      placeItems: 'center',
      color: '#fff',
      cursor: 'pointer'
    }}>{checked && <IcCheck size={12} stroke={3} />}</button>
      <span>{children}</span>
    </label>;
}
function Progress({
  step,
  total = 5
}) {
  return <div role="progressbar" aria-valuemin={0} aria-valuemax={total} aria-valuenow={step} aria-label={`Passo ${step} de ${total}`} style={{
    display: 'flex',
    gap: 6,
    padding: '0 20px'
  }}>
      {Array.from({
      length: total
    }).map((_, i) => <div key={i} style={{
      flex: 1,
      height: 6,
      borderRadius: 999,
      background: 'var(--muted)',
      overflow: 'hidden'
    }}>
          <div style={{
        height: '100%',
        width: i < step ? '100%' : '0%',
        background: 'var(--tenant-primary)',
        borderRadius: 999,
        transition: 'width .5s ease-out'
      }} />
        </div>)}
    </div>;
}
function ScreenHeader({
  onBack,
  right
}) {
  return <div style={{
    height: 44,
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: '0 12px'
  }}>
      {onBack ? <button onClick={onBack} type="button" aria-label="Voltar" style={{
      border: 0,
      background: 'transparent',
      padding: 10,
      cursor: 'pointer',
      color: 'var(--foreground)',
      display: 'grid',
      placeItems: 'center',
      borderRadius: 8
    }}>
          <IcArrowLeft size={22} aria-hidden="true" />
        </button> : <span style={{
      width: 42
    }} />}
      <div style={{
      fontWeight: 700,
      fontSize: 15,
      letterSpacing: '-0.02em',
      color: 'var(--foreground)'
    }}>
        <span style={{
        color: 'var(--tenant-primary)'
      }}>●</span> <span>myde</span>
      </div>
      <div style={{
      width: 42,
      display: 'flex',
      justifyContent: 'flex-end'
    }}>
        {right}
      </div>
    </div>;
}
function Card({
  children,
  style,
  ...rest
}) {
  return <div {...rest} style={{
    background: 'var(--card)',
    border: '1px solid var(--border)',
    borderRadius: 14,
    boxShadow: 'var(--shadow-sm)',
    padding: 20,
    display: 'flex',
    flexDirection: 'column',
    gap: 14,
    ...style
  }}>{children}</div>;
}
Object.assign(window, {
  Button,
  Input,
  Checkbox,
  Progress,
  ScreenHeader,
  Card,
  IcArrowLeft,
  IcChevronLeft,
  IcChevronRight,
  IcChevronDown,
  IcCheck,
  IcX,
  IcShieldCheck,
  IcShieldOff,
  IcCalendar,
  IcWallet,
  IcReceipt,
  IcPencil,
  IcHelp,
  IcLoader,
  IcPartyPopper,
  IcSparkles,
  IcHeart
});