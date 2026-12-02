const {
  useState: useStateENV2,
  useEffect: useEffectENV2,
  useRef: useRefENV2
} = React;
const ENV2_CEP_DB = {
  '01310100': {
    logradouro: 'Avenida Paulista',
    bairro: 'Bela Vista',
    localidade: 'São Paulo',
    uf: 'SP'
  },
  '20040020': {
    logradouro: 'Avenida Rio Branco',
    bairro: 'Centro',
    localidade: 'Rio de Janeiro',
    uf: 'RJ'
  },
  '30130010': {
    logradouro: 'Avenida Afonso Pena',
    bairro: 'Centro',
    localidade: 'Belo Horizonte',
    uf: 'MG'
  },
  '80010010': {
    logradouro: 'Rua XV de Novembro',
    bairro: 'Centro',
    localidade: 'Curitiba',
    uf: 'PR'
  },
  '40020000': {
    logradouro: 'Avenida Sete de Setembro',
    bairro: 'Centro',
    localidade: 'Salvador',
    uf: 'BA'
  }
};
function fetchCepMockV2(cep8) {
  return new Promise(resolve => {
    setTimeout(() => {
      if (ENV2_CEP_DB[cep8]) {
        resolve(ENV2_CEP_DB[cep8]);
        return;
      }
      if (cep8 === '00000000') {
        resolve(null);
        return;
      }
      resolve({
        logradouro: 'Rua das Acácias',
        bairro: 'Jardim Primavera',
        localidade: 'São Paulo',
        uf: 'SP'
      });
    }, 700);
  });
}
function formatCepV2(raw) {
  const d = (raw || '').replace(/\D/g, '').slice(0, 8);
  if (d.length <= 5) return d;
  return `${d.slice(0, 5)}-${d.slice(5)}`;
}
function EnderecoScreenV2({
  onContinue,
  onBack,
  needsKeyboard
}) {
  const [cep, setCep] = useStateENV2('');
  const [cepStatus, setCepStatus] = useStateENV2('idle');
  const [logradouro, setLogradouro] = useStateENV2('');
  const [bairro, setBairro] = useStateENV2('');
  const [localidade, setLocalidade] = useStateENV2('');
  const [uf, setUf] = useStateENV2('');
  const [numero, setNumero] = useStateENV2('');
  const [semNumero, setSemNumero] = useStateENV2(false);
  const [ufSheetOpen, setUfSheetOpen] = useStateENV2(false);
  const [anyFocused, setAnyFocused] = useStateENV2(false);
  useEffectENV2(() => {
    if (typeof needsKeyboard === 'function') needsKeyboard(anyFocused);
  }, [anyFocused, needsKeyboard]);
  useEffectENV2(() => {
    const digits = cep.replace(/\D/g, '');
    if (digits.length !== 8) {
      setCepStatus('idle');
      return;
    }
    let cancelled = false;
    setCepStatus('loading');
    fetchCepMockV2(digits).then(res => {
      if (cancelled) return;
      if (res) {
        setLogradouro(res.logradouro);
        setBairro(res.bairro);
        setLocalidade(res.localidade);
        setUf(res.uf);
        setCepStatus('ok');
        try {
          if (typeof document !== 'undefined' && document.activeElement && typeof document.activeElement.blur === 'function') {
            document.activeElement.blur();
          }
        } catch (e) {}
      } else {
        setCepStatus('notfound');
      }
    });
    return () => {
      cancelled = true;
    };
  }, [cep]);
  const showAddressFields = cepStatus === 'ok';
  const numeroValid = semNumero || numero.trim().length > 0;
  const canContinue = showAddressFields && numeroValid && logradouro.trim() && localidade.trim() && uf.trim();
  const finish = () => {
    if (!canContinue) return;
    onContinue && onContinue({
      cep,
      logradouro,
      numero: semNumero ? 'S/N' : numero,
      bairro,
      localidade,
      uf
    });
  };
  return <div data-screen-label="08 Endereço (v2)" style={{
    height: '100%',
    display: 'flex',
    flexDirection: 'column',
    background: 'var(--background)'
  }}>
      <div style={{
      flex: 1,
      minHeight: 0,
      overflowY: 'auto',
      overflowX: 'hidden',
      display: 'flex',
      flexDirection: 'column'
    }}>
        <ENV2Header onBack={onBack} />

        <div style={{
        padding: '12px 24px 24px',
        display: 'flex',
        flexDirection: 'column',
        gap: 22
      }}>
          <DPQuestionTitle title="Qual seu endereço?" />

          {}
          <DPUnderlineInput label="CEP" value={formatCepV2(cep)} onChange={v => setCep(v.replace(/\D/g, '').slice(0, 8))} inputMode="numeric" placeholder="00000-000" autoFocus onFocusChange={setAnyFocused} />

          {}
          {cepStatus !== 'ok' && <div style={{
          minHeight: 22,
          display: 'flex',
          alignItems: 'center',
          marginTop: -8
        }}>
              {cepStatus === 'loading' && <span style={env2StatusStyle('muted')}>
                  <ENV2Spinner /> Buscando endereço...
                </span>}
              {cepStatus === 'notfound' && <span style={env2StatusStyle('warn')}>
                  <ENV2Warn /> CEP não encontrado. Confira os números.
                </span>}
              {cepStatus === 'idle' && <a href="https://buscacepinter.correios.com.br/app/endereco/index.php" target="_blank" rel="noopener noreferrer" style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: 8,
            color: 'var(--tenant-primary)',
            textDecoration: 'none',
            fontSize: 14,
            fontWeight: 600,
            letterSpacing: '-0.01em',
            padding: '4px 0'
          }}>
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <circle cx="11" cy="11" r="8" />
                    <line x1="21" y1="21" x2="16.65" y2="16.65" />
                  </svg>
                  Não sei meu CEP
                </a>}
            </div>}

          {}
          {showAddressFields && <div key="addr-block" style={{
          display: 'flex',
          flexDirection: 'column',
          gap: 18,
          animation: 'env2-fields-in .35s cubic-bezier(.4,0,.2,1) both'
        }}>
              <DPUnderlineInput label="Rua / Avenida" value={logradouro} onChange={setLogradouro} onFocusChange={setAnyFocused} />

              <DPUnderlineInput label="Número" value={semNumero ? '' : numero} onChange={v => {
            setNumero(v);
            if (v) setSemNumero(false);
          }} inputMode="numeric" placeholder="123" disabled={semNumero} onFocusChange={setAnyFocused} />

              <label style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: 10,
            marginTop: -6,
            cursor: 'pointer',
            fontSize: 14,
            color: 'var(--foreground)',
            alignSelf: 'flex-start'
          }}>
                <span role="checkbox" aria-checked={semNumero} onClick={() => {
              const v = !semNumero;
              setSemNumero(v);
              if (v) setNumero('');
            }} style={{
              width: 20,
              height: 20,
              borderRadius: 6,
              border: `1.5px solid ${semNumero ? 'var(--tenant-primary)' : 'var(--border)'}`,
              background: semNumero ? 'var(--tenant-primary)' : 'transparent',
              display: 'grid',
              placeItems: 'center',
              color: 'var(--tenant-primary-foreground)',
              transition: 'all .15s'
            }}>
                  {semNumero && <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M20 6 9 17l-5-5" />
                    </svg>}
                </span>
                <span onClick={() => {
              const v = !semNumero;
              setSemNumero(v);
              if (v) setNumero('');
            }}>
                  Endereço sem número
                </span>
              </label>

              <DPUnderlineInput label="Bairro" value={bairro} onChange={setBairro} onFocusChange={setAnyFocused} />

              <div style={{
            display: 'grid',
            gridTemplateColumns: '1fr 100px',
            gap: 14
          }}>
                <DPUnderlineInput label="Cidade" value={localidade} onChange={setLocalidade} onFocusChange={setAnyFocused} />
                <ENV2UFSelectField value={uf} onClick={() => setUfSheetOpen(true)} />
              </div>
            </div>}
        </div>
      </div>

      <DPCta disabled={!canContinue} onClick={finish} label="Continuar" />

      {}
      {window.ENUFSheet && <window.ENUFSheet open={ufSheetOpen} selected={uf} onClose={() => setUfSheetOpen(false)} onPick={v => {
      setUf(v);
      setUfSheetOpen(false);
    }} />}

      <style>{`
        @keyframes env2-fields-in {
          from { opacity: 0; transform: translateY(6px); }
          to   { opacity: 1; transform: translateY(0); }
        }
        @keyframes env2-fade-in {
          from { opacity: 0; transform: translateY(-2px); }
          to   { opacity: 1; transform: translateY(0); }
        }
        @keyframes env2-spin { to { transform: rotate(360deg); } }
      `}</style>
    </div>;
}
function ENV2Header({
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
function ENV2UFSelectField({
  value,
  onClick
}) {
  const filled = !!value;
  return <div style={{
    position: 'relative',
    paddingTop: 16,
    display: 'flex',
    flexDirection: 'column'
  }}>
      <span style={{
      position: 'absolute',
      left: 0,
      top: filled ? 0 : 22,
      fontSize: filled ? 12 : 16,
      fontWeight: 500,
      letterSpacing: '.01em',
      color: 'var(--muted-foreground)',
      pointerEvents: 'none',
      transition: 'top .18s ease, font-size .18s ease'
    }}>UF</span>
      <button type="button" onClick={onClick} style={{
      height: 36,
      padding: '0 0 4px',
      border: 0,
      background: 'transparent',
      display: 'flex',
      alignItems: 'center',
      gap: 6,
      cursor: 'pointer',
      textAlign: 'left',
      color: 'var(--foreground)'
    }}>
        <span style={{
        flex: 1,
        minWidth: 0,
        fontFamily: 'inherit',
        fontSize: 16,
        fontWeight: 500,
        color: filled ? 'var(--foreground)' : 'transparent'
      }}>{filled ? value : 'placeholder'}</span>
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{
        color: 'var(--muted-foreground)',
        flexShrink: 0
      }}>
          <path d="m6 9 6 6 6-6" />
        </svg>
      </button>
      <div style={{
      position: 'relative',
      height: 1.5,
      background: 'var(--border)'
    }}>
        <div style={{
        position: 'absolute',
        inset: 0,
        background: 'var(--tenant-primary)',
        transform: 'scaleX(0)',
        transformOrigin: 'left center',
        transition: 'transform .22s cubic-bezier(.4,0,.2,1)'
      }} />
      </div>
    </div>;
}
function env2StatusStyle(kind) {
  const map = {
    muted: 'var(--muted-foreground)',
    ok: 'oklch(0.55 0.14 150)',
    warn: 'oklch(0.58 0.18 35)'
  };
  return {
    display: 'inline-flex',
    alignItems: 'center',
    gap: 8,
    color: map[kind] || 'var(--foreground)',
    fontSize: 14,
    fontWeight: 500,
    letterSpacing: '-0.01em',
    animation: 'env2-fade-in .2s ease-out'
  };
}
function env2LinkBtnStyle() {
  return {
    background: 'transparent',
    border: 0,
    padding: 0,
    color: 'var(--tenant-primary)',
    fontFamily: 'inherit',
    fontSize: 14,
    fontWeight: 600,
    letterSpacing: '-0.01em',
    cursor: 'pointer',
    textAlign: 'left'
  };
}
function ENV2Spinner() {
  return <svg width="16" height="16" viewBox="0 0 32 32" style={{
    animation: 'env2-spin 0.9s linear infinite'
  }}>
      <circle cx="16" cy="16" r="13" fill="none" stroke="var(--border)" strokeWidth="3" />
      <circle cx="16" cy="16" r="13" fill="none" stroke="var(--tenant-primary)" strokeWidth="3" strokeLinecap="round" strokeDasharray="30 200" />
    </svg>;
}
function ENV2Warn() {
  return <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="12" r="10" />
      <line x1="12" y1="8" x2="12" y2="12" />
      <line x1="12" y1="16" x2="12.01" y2="16" />
    </svg>;
}
Object.assign(window, {
  EnderecoScreenV2
});