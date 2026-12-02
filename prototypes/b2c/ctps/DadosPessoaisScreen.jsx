const {
  useState: useStateDP,
  useRef: useRefDP,
  useEffect: useEffectDP
} = React;
function DadosPessoaisScreen({
  onContinue,
  onBack,
  needsKeyboard,
  initialStep = 0,
  onStepChange,
  aviso = null
}) {
  const [step, setStep] = useStateDP(initialStep);
  const [email, setEmail] = useStateDP('');
  const [nascimento, setNascimento] = useStateDP('');
  const [estado, setEstado] = useStateDP('');
  const [genero, setGenero] = useStateDP('');
  const [emailFocused, setEmailFocused] = useStateDP(false);
  const [nascFocused, setNascFocused] = useStateDP(false);
  useEffectDP(() => {
    setStep(initialStep);
  }, [initialStep]);
  const goNext = () => setStep(s => {
    const n = s + 1;
    onStepChange && onStepChange(n);
    return n;
  });
  useEffectDP(() => {
    if (typeof needsKeyboard !== 'function') return;
    if (step === 3) needsKeyboard(emailFocused, 'text');else if (step === 0) needsKeyboard(nascFocused, 'numeric');else needsKeyboard(false, 'text');
  }, [step, emailFocused, nascFocused, needsKeyboard]);
  const handleBack = () => {
    if (step === 0) {
      onBack && onBack();
    } else {
      setStep(s => {
        const n = s - 1;
        onStepChange && onStepChange(n);
        return n;
      });
    }
  };
  return <div data-screen-label={step === 0 ? '05 Nascimento' : step === 1 ? '06 Estado civil' : step === 2 ? '07 Gênero' : '08 E-mail'} style={{
    height: '100%',
    display: 'flex',
    flexDirection: 'column',
    background: 'var(--background)'
  }}>
      {}
      <div key={step} style={{
      flex: 1,
      display: 'flex',
      flexDirection: 'column',
      minHeight: 0,
      animation: 'dp-step-in .25s ease-out'
    }}>
        {step === 3 && <DPStepEmail value={email} onChange={setEmail} onContinue={() => onContinue && onContinue({
        email,
        nascimento,
        estado,
        genero
      })} onFocusChange={setEmailFocused} onBack={handleBack} aviso={aviso} />}
        {step === 0 && <DPStepNascimento value={nascimento} onChange={setNascimento} onContinue={goNext} onFocusChange={setNascFocused} onBack={handleBack} aviso={aviso} />}
        {step === 1 && <DPStepChoice title="Qual seu estado civil?" value={estado} onChange={setEstado} onContinue={goNext} onBack={handleBack} aviso={aviso} options={[{
        value: 'solteiro',
        label: 'Solteiro(a)'
      }, {
        value: 'casado',
        label: 'Casado(a)'
      }, {
        value: 'uniao_estavel',
        label: 'União estável'
      }, {
        value: 'divorciado',
        label: 'Divorciado(a)'
      }, {
        value: 'viuvo',
        label: 'Viúvo(a)'
      }]} />}
        {step === 2 && <DPStepChoice title="Com qual gênero você se identifica?" value={genero} onChange={setGenero} onContinue={goNext} onBack={handleBack} aviso={aviso} options={[{
        value: 'feminino',
        label: 'Feminino'
      }, {
        value: 'masculino',
        label: 'Masculino'
      }, {
        value: 'nao_binario',
        label: 'Não-binário'
      }, {
        value: 'outro',
        label: 'Outro'
      }, {
        value: 'prefiro_nao',
        label: 'Prefiro não dizer'
      }]} />}
      </div>

      <style>{`
        @keyframes dp-step-in {
          from { opacity: 0; transform: translateX(8px); }
          to   { opacity: 1; transform: translateX(0); }
        }
      `}</style>
    </div>;
}
function DPProgressDots({
  current,
  total
}) {
  return <div style={{
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
    padding: '4px 0 8px',
    flexShrink: 0
  }}>
      {Array.from({
      length: total
    }).map((_, i) => {
      const isActive = i === current;
      const isDone = i < current;
      return <div key={i} style={{
        height: 4,
        borderRadius: 999,
        width: isActive ? 22 : 6,
        background: isDone || isActive ? 'var(--tenant-primary)' : 'var(--border)',
        transition: 'all .25s cubic-bezier(.4,0,.2,1)'
      }} />;
    })}
    </div>;
}
function DPStepEmail({
  value,
  onChange,
  onContinue,
  onFocusChange,
  onBack,
  aviso
}) {
  const valid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value.trim());
  return <>
      <div style={{
      flex: 1,
      minHeight: 0,
      overflowY: 'auto',
      overflowX: 'hidden',
      display: 'flex',
      flexDirection: 'column'
    }}>
        <DPSharedHeader onBack={onBack} />
        {aviso ? <div style={{
        padding: '4px 24px 0'
      }}>{aviso}</div> : null}
        <div style={{
        padding: '12px 24px 8px',
        display: 'flex',
        flexDirection: 'column',
        gap: 18
      }}>
        <DPQuestionTitle title="Qual é o seu e-mail?" />
        <DPUnderlineInput label="E-mail" value={value} onChange={onChange} type="email" inputMode="email" placeholder="seu@email.com" autoFocus onFocusChange={onFocusChange} onEnter={() => valid && onContinue()} showDomainSuggestions />
        </div>
      </div>
      <DPCta disabled={!valid} onClick={() => valid && onContinue()} label="Continuar" />
    </>;
}
function formatBirthDateDP(raw) {
  const d = (raw || '').replace(/\D/g, '').slice(0, 8);
  if (d.length <= 2) return d;
  if (d.length <= 4) return `${d.slice(0, 2)}/${d.slice(2)}`;
  return `${d.slice(0, 2)}/${d.slice(2, 4)}/${d.slice(4)}`;
}
function isPlausibleBirthDateDP(formatted) {
  const m = /^(\d{2})\/(\d{2})\/(\d{4})$/.exec(formatted || '');
  if (!m) return false;
  const dd = +m[1],
    mm = +m[2],
    yyyy = +m[3];
  if (mm < 1 || mm > 12) return false;
  if (dd < 1 || dd > 31) return false;
  const d = new Date(yyyy, mm - 1, dd);
  if (d.getFullYear() !== yyyy || d.getMonth() !== mm - 1 || d.getDate() !== dd) return false;
  const today = new Date();
  let age = today.getFullYear() - yyyy;
  const beforeBday = today.getMonth() < mm - 1 || today.getMonth() === mm - 1 && today.getDate() < dd;
  if (beforeBday) age -= 1;
  return age >= 18 && age <= 100;
}
function DPStepNascimento({
  value,
  onChange,
  onContinue,
  onFocusChange,
  onBack,
  aviso
}) {
  const [touched, setTouched] = useStateDP(false);
  const valid = isPlausibleBirthDateDP(value);
  const hasError = touched && value.length === 10 && !valid;
  return <>
      <div style={{
      flex: 1,
      minHeight: 0,
      overflowY: 'auto',
      overflowX: 'hidden',
      display: 'flex',
      flexDirection: 'column'
    }}>
        <DPSharedHeader onBack={onBack} />
        {aviso ? <div style={{
        padding: '4px 24px 0'
      }}>{aviso}</div> : null}
        <div style={{
        padding: '12px 24px 8px',
        display: 'flex',
        flexDirection: 'column',
        gap: 18
      }}>
          <DPQuestionTitle title="Qual sua data de nascimento?" />
          <div style={{
          display: 'flex',
          flexDirection: 'column',
          gap: 8
        }}>
            <DPUnderlineInput label="Data de nascimento" value={value} onChange={v => {
            onChange(formatBirthDateDP(v));
            setTouched(false);
          }} type="text" inputMode="numeric" placeholder="DD/MM/AAAA" autoFocus onFocusChange={(focused, mode) => {
            onFocusChange && onFocusChange(focused, mode);
            if (!focused) setTouched(true);
          }} onEnter={() => valid && onContinue()} />
            {hasError ? <span role="alert" style={{
            fontSize: 13,
            color: 'var(--destructive, #c0334a)',
            display: 'flex',
            alignItems: 'center',
            gap: 6
          }}>
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
                  <circle cx="12" cy="12" r="10" />
                  <path d="M12 8v5" /><path d="M12 16h.01" />
                </svg>
                Data inválida. Você precisa ter 18 anos ou mais.
              </span> : <span style={{
            fontSize: 13,
            color: 'var(--muted-foreground)'
          }}>
                Use o formato DD/MM/AAAA.
              </span>}
          </div>
        </div>
      </div>
      <DPCta disabled={!valid} onClick={() => valid && onContinue()} label="Continuar" />
    </>;
}
function DPStepChoice({
  title,
  value,
  onChange,
  onContinue,
  options,
  onBack,
  aviso
}) {
  return <>
      <div style={{
      flex: 1,
      minHeight: 0,
      overflowY: 'auto',
      overflowX: 'hidden',
      display: 'flex',
      flexDirection: 'column'
    }}>
        <DPSharedHeader onBack={onBack} />
        {aviso ? <div style={{
        padding: '4px 24px 0'
      }}>{aviso}</div> : null}
        <div style={{
        padding: '12px 24px 8px',
        display: 'flex',
        flexDirection: 'column',
        gap: 18
      }}>
        <DPQuestionTitle title={title} />
        <div style={{
          display: 'flex',
          flexDirection: 'column',
          gap: 10
        }}>
          {options.map(o => {
            const isSel = o.value === value;
            return <button key={o.value} onClick={() => onChange(o.value)} style={{
              width: '100%',
              minHeight: 56,
              padding: '14px 18px',
              borderRadius: 14,
              border: `1.5px solid ${isSel ? 'var(--tenant-primary)' : 'var(--border)'}`,
              background: isSel ? 'color-mix(in oklab, var(--tenant-primary), transparent 92%)' : 'var(--background)',
              color: 'var(--foreground)',
              fontFamily: 'inherit',
              fontSize: 16,
              fontWeight: 500,
              letterSpacing: '-0.01em',
              textAlign: 'left',
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              transition: 'background .15s, border-color .15s'
            }}>
                <span>{o.label}</span>
                <span style={{
                width: 22,
                height: 22,
                borderRadius: 999,
                border: `1.5px solid ${isSel ? 'var(--tenant-primary)' : 'var(--border)'}`,
                background: isSel ? 'var(--tenant-primary)' : 'transparent',
                display: 'grid',
                placeItems: 'center',
                color: 'var(--tenant-primary-foreground)',
                transition: 'all .15s'
              }}>
                  {isSel && <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M20 6 9 17l-5-5" />
                    </svg>}
                </span>
              </button>;
          })}
        </div>
        </div>
      </div>
      <DPCta disabled={!value} onClick={() => value && onContinue && onContinue(value)} label="Continuar" />
    </>;
}
function DPSharedHeader({
  onBack
}) {
  const {
    openFaq
  } = window.useFAQ ? window.useFAQ() : {
    openFaq: () => {}
  };
  return <header style={{
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    padding: '8px 20px 8px',
    position: 'relative'
  }}>
      <button aria-label="Voltar" onClick={onBack} style={{
      position: 'absolute',
      left: 12,
      top: '50%',
      transform: 'translateY(-50%)',
      width: 36,
      height: 36,
      borderRadius: 999,
      border: 0,
      background: 'transparent',
      display: 'grid',
      placeItems: 'center',
      cursor: 'pointer',
      color: 'var(--foreground)',
      padding: 0
    }}>
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
          <path d="m15 18-6-6 6-6" />
        </svg>
      </button>
      <MarcaLogo height={28} />
      <button aria-label="Ajuda" onClick={openFaq} style={{
      position: 'absolute',
      right: 16,
      top: '50%',
      transform: 'translateY(-50%)',
      width: 36,
      height: 36,
      borderRadius: 999,
      border: 0,
      background: 'transparent',
      display: 'grid',
      placeItems: 'center',
      cursor: 'pointer',
      color: 'var(--muted-foreground)',
      padding: 0
    }}>
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="12" cy="12" r="10" />
          <path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3" />
          <line x1="12" y1="17" x2="12.01" y2="17" />
        </svg>
      </button>
    </header>;
}
function DPQuestionTitle({
  title,
  subtitle
}) {
  return <div style={{
    display: 'flex',
    flexDirection: 'column',
    gap: 6
  }}>
      <h1 style={{
      margin: 0,
      fontSize: 22,
      fontWeight: 700,
      letterSpacing: '-0.02em',
      color: 'var(--foreground)',
      lineHeight: 1.2,
      textWrap: 'pretty'
    }}>{title}</h1>
      {subtitle && <p style={{
      margin: 0,
      fontSize: 14,
      color: 'var(--muted-foreground)',
      lineHeight: 1.45
    }}>{subtitle}</p>}
    </div>;
}
function DPCta({
  disabled,
  onClick,
  label
}) {
  return <div style={{
    padding: '8px 20px 16px',
    flexShrink: 0,
    background: 'var(--background)'
  }}>
      <button disabled={disabled} onMouseDown={e => e.preventDefault()} onClick={onClick} style={{
      width: '100%',
      height: 48,
      borderRadius: 999,
      border: 0,
      background: disabled ? 'var(--muted)' : 'var(--tenant-button)',
      color: disabled ? 'var(--muted-foreground)' : 'var(--tenant-button-foreground)',
      fontFamily: 'inherit',
      fontSize: 15,
      fontWeight: 600,
      letterSpacing: '-0.01em',
      cursor: disabled ? 'not-allowed' : 'pointer',
      boxShadow: disabled ? 'none' : 'var(--shadow-lg)',
      transition: 'background .2s, color .2s'
    }}>
        {label}
      </button>
    </div>;
}
function DPUnderlineInput({
  label,
  value,
  onChange,
  placeholder,
  inputMode = 'text',
  type = 'text',
  autoFocus = false,
  onEnter,
  onFocusChange,
  showDomainSuggestions = false
}) {
  const [focused, setFocused] = useStateDP(false);
  const floated = focused || !!value;
  const ref = useRefDP(null);
  useEffectDP(() => {
    if (autoFocus) {
      const t = setTimeout(() => {
        ref.current && ref.current.focus();
      }, 380);
      return () => clearTimeout(t);
    }
  }, [autoFocus]);
  const handleFocus = () => {
    setFocused(true);
    onFocusChange && onFocusChange(true, inputMode);
    const anchor = () => {
      const el = ref.current;
      if (!el) return;
      let p = el.parentElement;
      while (p && p !== document.body) {
        const cs = getComputedStyle(p);
        if (/(auto|scroll)/.test(cs.overflowY) && p.scrollHeight > p.clientHeight) {
          const elRect = el.getBoundingClientRect();
          const pRect = p.getBoundingClientRect();
          const desiredFromTop = Math.max(24, (p.clientHeight - elRect.height) / 2);
          const delta = elRect.top - pRect.top - desiredFromTop;
          if (Math.abs(delta) > 4) {
            p.scrollTo({
              top: p.scrollTop + delta,
              behavior: 'smooth'
            });
          }
          return;
        }
        p = p.parentElement;
      }
    };
    requestAnimationFrame(anchor);
    setTimeout(anchor, 320);
  };
  const handleBlur = () => {
    setFocused(false);
    onFocusChange && onFocusChange(false, inputMode);
  };
  const atIdx = value.indexOf('@');
  const localPart = atIdx >= 0 ? value.slice(0, atIdx) : '';
  const typedDomain = atIdx >= 0 ? value.slice(atIdx + 1) : '';
  const POPULAR_DOMAINS = ['gmail.com', 'hotmail.com', 'outlook.com', 'yahoo.com.br', 'yahoo.com', 'icloud.com', 'bol.com.br', 'uol.com.br', 'live.com'];
  const matches = POPULAR_DOMAINS.filter(d => d.toLowerCase().startsWith(typedDomain.toLowerCase())).slice(0, 5);
  const showSuggestions = showDomainSuggestions && focused && atIdx >= 0 && localPart.length > 0 && matches.length > 0 && !POPULAR_DOMAINS.includes(typedDomain.toLowerCase());
  const pickDomain = d => {
    onChange && onChange(`${localPart}@${d}`);
    setTimeout(() => {
      ref.current && ref.current.focus();
    }, 0);
  };
  return <div style={{
    position: 'relative',
    paddingTop: 20,
    display: 'flex',
    flexDirection: 'column',
    minWidth: 0
  }}>
      <span style={{
      position: 'absolute',
      left: 0,
      top: floated ? 0 : 28,
      fontSize: floated ? 13 : 20,
      fontWeight: 500,
      letterSpacing: '.01em',
      color: focused ? 'var(--tenant-primary)' : 'var(--muted-foreground)',
      pointerEvents: 'none',
      transition: 'top .18s ease, font-size .18s ease, color .18s ease'
    }}>{label}</span>
      <input ref={ref} type={type} inputMode={inputMode} value={value} onChange={e => onChange && onChange(e.target.value)} onFocus={handleFocus} onBlur={handleBlur} onKeyDown={e => {
      if (e.key === 'Enter' && onEnter) onEnter();
    }} placeholder={floated ? placeholder : ''} style={{
      width: '100%',
      minWidth: 0,
      height: 44,
      padding: '0 0 6px',
      border: 0,
      background: 'transparent',
      fontFamily: 'inherit',
      fontSize: 20,
      fontWeight: 500,
      color: 'var(--foreground)',
      outline: 'none',
      borderRadius: 0,
      caretColor: 'var(--tenant-primary)',
      boxSizing: 'border-box'
    }} />
      <div style={{
      position: 'relative',
      height: 2,
      background: 'var(--border)',
      marginTop: -2
    }}>
        <div style={{
        position: 'absolute',
        inset: 0,
        background: 'var(--tenant-primary)',
        transform: focused ? 'scaleX(1)' : 'scaleX(0)',
        transformOrigin: 'left center',
        transition: 'transform .22s cubic-bezier(.4,0,.2,1)'
      }} />
      </div>
      {showSuggestions && <div style={{
      display: 'flex',
      flexWrap: 'wrap',
      gap: 8,
      marginTop: 12,
      animation: 'dp-sugg-in .18s ease-out'
    }}>
          {matches.map(d => <button key={d} type="button" onMouseDown={e => e.preventDefault()} onClick={() => pickDomain(d)} style={{
        height: 44,
        padding: '0 18px',
        borderRadius: 999,
        border: '1px solid var(--border)',
        background: 'var(--background)',
        color: 'var(--foreground)',
        fontFamily: 'inherit',
        fontSize: 16,
        fontWeight: 500,
        cursor: 'pointer',
        display: 'inline-flex',
        alignItems: 'center',
        gap: 6
      }}>
              <span style={{
          color: 'var(--muted-foreground)'
        }}>@</span>
              <span>{d}</span>
            </button>)}
          <style>{`@keyframes dp-sugg-in { from { opacity: 0; transform: translateY(-4px); } to { opacity: 1; transform: translateY(0); } }`}</style>
        </div>}
    </div>;
}
Object.assign(window, {
  DadosPessoaisScreen
});