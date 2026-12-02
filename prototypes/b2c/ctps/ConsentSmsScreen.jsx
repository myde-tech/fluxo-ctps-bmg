const {
  useState: useCS,
  useEffect: useCE,
  useRef: useCR
} = React;
const CS_RESEND_SECONDS = 60;
function csResendLabel(cooldown, isResending) {
  if (isResending) return 'Reenviando...';
  if (cooldown > 0) return `Reenviar código em ${cooldown}s`;
  return 'Reenviar código';
}
function ConsentSmsScreen({
  providerName = 'Paraná Banco',
  providerLogo,
  maskedPhone = '(**) *****-4077',
  codeLength = 5,
  onSuccess,
  onBack,
  needsKeyboard
}) {
  const CS_CODE_LENGTH = codeLength;
  const CS_INVALID_CODE = '0'.repeat(codeLength);
  const [digits, setDigits] = useCS(Array(CS_CODE_LENGTH).fill(''));
  const [error, setError] = useCS('');
  const [isValidating, setIsValidating] = useCS(false);
  const [cooldown, setCooldown] = useCS(CS_RESEND_SECONDS);
  const [isResending, setIsResending] = useCS(false);
  const inputRefs = useCR([]);
  useCE(() => {
    if (typeof needsKeyboard === 'function') needsKeyboard(!isValidating, 'numeric');
    return () => {
      if (typeof needsKeyboard === 'function') needsKeyboard(false, 'numeric');
    };
  }, [isValidating, needsKeyboard]);
  useCE(() => {
    if (cooldown <= 0) return;
    const t = setInterval(() => setCooldown(c => c <= 1 ? 0 : c - 1), 1000);
    return () => clearInterval(t);
  }, [cooldown]);
  const submit = code => {
    setIsValidating(true);
    setError('');
    setTimeout(() => {
      if (code === CS_INVALID_CODE) {
        setIsValidating(false);
        setError('Código inválido, tente novamente.');
        setDigits(Array(CS_CODE_LENGTH).fill(''));
        inputRefs.current[0] && inputRefs.current[0].focus();
        return;
      }
      onSuccess && onSuccess();
    }, 1200);
  };
  const handleChange = (i, raw) => {
    if (!/^\d?$/.test(raw)) return;
    const next = digits.slice();
    next[i] = raw;
    setDigits(next);
    if (raw && i < CS_CODE_LENGTH - 1) inputRefs.current[i + 1] && inputRefs.current[i + 1].focus();
    const code = next.join('');
    if (code.length === CS_CODE_LENGTH && !next.includes('')) submit(code);
  };
  const handleKeyDown = (i, e) => {
    if (e.key === 'Backspace' && !digits[i] && i > 0) {
      inputRefs.current[i - 1] && inputRefs.current[i - 1].focus();
    }
  };
  const handlePaste = e => {
    e.preventDefault();
    const text = (e.clipboardData.getData('text') || '').replace(/\D/g, '').slice(0, CS_CODE_LENGTH);
    if (!text) return;
    const next = Array(CS_CODE_LENGTH).fill('');
    for (let i = 0; i < text.length; i++) next[i] = text[i];
    setDigits(next);
    const last = Math.min(text.length, CS_CODE_LENGTH) - 1;
    inputRefs.current[last] && inputRefs.current[last].focus();
    if (text.length === CS_CODE_LENGTH) submit(text);
  };
  const handleResend = () => {
    setIsResending(true);
    setTimeout(() => {
      setIsResending(false);
      setCooldown(CS_RESEND_SECONDS);
    }, 900);
  };
  return <div data-screen-label="Código SMS" style={{
    height: '100%',
    display: 'flex',
    flexDirection: 'column',
    background: 'var(--background)',
    position: 'relative'
  }}>
      <div aria-hidden="true" style={{
      position: 'absolute',
      left: 0,
      right: 0,
      top: -54,
      height: 54,
      background: 'var(--background)',
      pointerEvents: 'none'
    }} />

      <header style={{
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      padding: '8px 20px',
      position: 'relative',
      minHeight: 48,
      flexShrink: 0
    }}>
        <button aria-label="Voltar" onClick={onBack} style={{
        position: 'absolute',
        left: 16,
        top: '50%',
        transform: 'translateY(-50%)',
        width: 36,
        height: 36,
        borderRadius: 999,
        border: 0,
        background: 'transparent',
        cursor: 'pointer',
        display: 'grid',
        placeItems: 'center',
        color: 'var(--foreground)'
      }}>
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="m15 18-6-6 6-6" />
          </svg>
        </button>
        <MarcaLogo height={28} />
      </header>

      <div style={{
      flex: 1,
      minHeight: 0,
      overflowY: 'auto',
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      gap: 24,
      padding: '24px 20px 32px',
      textAlign: 'center'
    }}>
        {}
        <div style={{
        position: 'relative',
        width: 80,
        height: 80,
        flexShrink: 0
      }}>
          <div style={{
          width: 80,
          height: 80,
          borderRadius: 999,
          background: 'var(--muted)',
          display: 'grid',
          placeItems: 'center',
          overflow: 'hidden'
        }}>
            {providerLogo ? <img alt={providerName} src={providerLogo} style={{
            width: 48,
            height: 48,
            objectFit: 'contain'
          }} /> : <span style={{
            fontSize: 16,
            fontWeight: 600,
            color: 'var(--foreground)'
          }}>{providerName}</span>}
          </div>
          <div style={{
          position: 'absolute',
          right: -4,
          bottom: -4,
          width: 28,
          height: 28,
          borderRadius: 999,
          display: 'grid',
          placeItems: 'center',
          background: 'var(--tenant-button)',
          color: 'var(--tenant-button-foreground, #fff)',
          boxShadow: '0 0 0 2px var(--background)'
        }}>
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
            </svg>
          </div>
        </div>

        <div style={{
        display: 'flex',
        flexDirection: 'column',
        gap: 8
      }}>
          <h2 style={{
          margin: 0,
          fontSize: 20,
          fontWeight: 600,
          letterSpacing: '-0.01em',
          color: 'var(--foreground)'
        }}>
            Digite o código de acesso
          </h2>
          <p style={{
          margin: 0,
          fontSize: 14,
          lineHeight: 1.5,
          color: 'var(--muted-foreground)'
        }}>
            Insira o código de {CS_CODE_LENGTH} dígitos que enviamos por SMS para o número:
          </p>
          <p style={{
          margin: 0,
          fontSize: 14,
          fontWeight: 500,
          color: 'var(--foreground)'
        }}>
            {maskedPhone}
          </p>
        </div>

        <div style={{
        display: 'flex',
        gap: 12
      }}>
          {digits.map((d, i) => <input key={i} ref={el => {
          inputRefs.current[i] = el;
        }} value={d} disabled={isValidating} type="text" inputMode="numeric" maxLength={1} autoFocus={i === 0} onChange={e => handleChange(i, e.target.value)} onKeyDown={e => handleKeyDown(i, e)} onPaste={i === 0 ? handlePaste : undefined} style={{
          height: 56,
          width: 48,
          borderRadius: 8,
          boxSizing: 'border-box',
          padding: 0,
          border: '1px solid var(--border)',
          background: 'var(--background)',
          color: 'var(--foreground)',
          textAlign: 'center',
          fontSize: 20,
          fontWeight: 600,
          fontFamily: 'inherit',
          outline: 'none',
          opacity: isValidating ? .5 : 1,
          transition: 'border-color .15s'
        }} />)}
        </div>

        {error && <p role="alert" style={{
        margin: 0,
        fontSize: 14,
        color: 'var(--destructive, #c0334a)'
      }}>
            {error}
          </p>}

        {isValidating && <div style={{
        display: 'flex',
        alignItems: 'center',
        gap: 8,
        fontSize: 14,
        color: 'var(--muted-foreground)'
      }}>
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" style={{
          animation: 'cs-spin 1s linear infinite'
        }}>
              <path d="M21 12a9 9 0 1 1-9-9" />
            </svg>
            Validando código...
          </div>}

        <button type="button" onClick={handleResend} disabled={cooldown > 0 || isResending} style={{
        border: 0,
        background: 'transparent',
        fontFamily: 'inherit',
        fontSize: 14,
        color: 'var(--muted-foreground)',
        textDecoration: cooldown > 0 || isResending ? 'none' : 'underline',
        opacity: cooldown > 0 || isResending ? .5 : 1,
        cursor: cooldown > 0 || isResending ? 'default' : 'pointer',
        padding: 0
      }}>
          {csResendLabel(cooldown, isResending)}
        </button>

        <p style={{
        margin: 0,
        display: 'inline-flex',
        alignItems: 'center',
        gap: 6,
        fontSize: 12,
        color: 'var(--muted-foreground)'
      }}>
          <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
            <rect x="3" y="11" width="18" height="11" rx="2" />
            <path d="M7 11V7a5 5 0 0 1 10 0v4" />
          </svg>
          Ambiente seguro · dados criptografados
        </p>
      </div>

      <style>{`
        @keyframes cs-spin { to { transform: rotate(360deg); } }
      `}</style>
    </div>;
}