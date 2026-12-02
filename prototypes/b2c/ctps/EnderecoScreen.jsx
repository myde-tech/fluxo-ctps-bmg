const {
  useState: useStateEN,
  useEffect: useEffectEN,
  useRef: useRefEN
} = React;
const BR_UFS = [{
  uf: 'AC',
  name: 'Acre'
}, {
  uf: 'AL',
  name: 'Alagoas'
}, {
  uf: 'AM',
  name: 'Amazonas'
}, {
  uf: 'AP',
  name: 'Amapá'
}, {
  uf: 'BA',
  name: 'Bahia'
}, {
  uf: 'CE',
  name: 'Ceará'
}, {
  uf: 'DF',
  name: 'Distrito Federal'
}, {
  uf: 'ES',
  name: 'Espírito Santo'
}, {
  uf: 'GO',
  name: 'Goiás'
}, {
  uf: 'MA',
  name: 'Maranhão'
}, {
  uf: 'MG',
  name: 'Minas Gerais'
}, {
  uf: 'MS',
  name: 'Mato Grosso do Sul'
}, {
  uf: 'MT',
  name: 'Mato Grosso'
}, {
  uf: 'PA',
  name: 'Pará'
}, {
  uf: 'PB',
  name: 'Paraíba'
}, {
  uf: 'PE',
  name: 'Pernambuco'
}, {
  uf: 'PI',
  name: 'Piauí'
}, {
  uf: 'PR',
  name: 'Paraná'
}, {
  uf: 'RJ',
  name: 'Rio de Janeiro'
}, {
  uf: 'RN',
  name: 'Rio Grande do Norte'
}, {
  uf: 'RO',
  name: 'Rondônia'
}, {
  uf: 'RR',
  name: 'Roraima'
}, {
  uf: 'RS',
  name: 'Rio Grande do Sul'
}, {
  uf: 'SC',
  name: 'Santa Catarina'
}, {
  uf: 'SE',
  name: 'Sergipe'
}, {
  uf: 'SP',
  name: 'São Paulo'
}, {
  uf: 'TO',
  name: 'Tocantins'
}];
window.BR_UFS = BR_UFS;
const ENDERECO_CEP_DB = {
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
function fetchCepMock(cep8) {
  return new Promise(resolve => {
    setTimeout(() => {
      if (ENDERECO_CEP_DB[cep8]) {
        resolve(ENDERECO_CEP_DB[cep8]);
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
    }, 600);
  });
}
function formatCep(raw) {
  const d = (raw || '').replace(/\D/g, '').slice(0, 8);
  if (d.length <= 5) return d;
  return `${d.slice(0, 5)}-${d.slice(5)}`;
}
function EnderecoScreen({
  onContinue,
  onBack,
  needsKeyboard
}) {
  const {
    openFaq
  } = window.useFAQ ? window.useFAQ() : {
    openFaq: () => {}
  };
  const [cep, setCep] = useStateEN('');
  const [cepStatus, setCepStatus] = useStateEN('idle');
  const [logradouro, setLogradouro] = useStateEN('');
  const [bairro, setBairro] = useStateEN('');
  const [localidade, setLocalidade] = useStateEN('');
  const [uf, setUf] = useStateEN('');
  const [ufSheetOpen, setUfSheetOpen] = useStateEN(false);
  const [numero, setNumero] = useStateEN('');
  const [complemento, setComplemento] = useStateEN('');
  const [anyFocused, setAnyFocused] = useStateEN(false);
  const [kbVariant, setKbVariant] = useStateEN('text');
  const handleInputFocus = React.useCallback((focused, inputMode) => {
    setAnyFocused(focused);
    if (focused) {
      setKbVariant(inputMode === 'numeric' || inputMode === 'decimal' || inputMode === 'tel' ? 'numeric' : 'text');
    }
  }, []);
  useEffectEN(() => {
    if (typeof needsKeyboard === 'function') needsKeyboard(anyFocused, kbVariant);
  }, [anyFocused, kbVariant, needsKeyboard]);
  useEffectEN(() => {
    const digits = cep.replace(/\D/g, '');
    if (digits.length !== 8) {
      if (cepStatus !== 'idle') setCepStatus('idle');
      return;
    }
    let cancelled = false;
    setCepStatus('loading');
    if (document.activeElement && typeof document.activeElement.blur === 'function') {
      document.activeElement.blur();
    }
    fetchCepMock(digits).then(res => {
      if (cancelled) return;
      if (res) {
        setLogradouro(res.logradouro);
        setBairro(res.bairro);
        setLocalidade(res.localidade);
        setUf(res.uf);
        setCepStatus('ok');
      } else {
        setCepStatus('notfound');
      }
    });
    return () => {
      cancelled = true;
    };
  }, [cep]);
  const showAddressFields = cepStatus === 'ok';
  const numeroValid = numero.trim().length > 0;
  const canContinue = showAddressFields && numeroValid && logradouro.trim() && localidade.trim() && uf.trim();
  return <div data-screen-label="08 Endereço" style={{
    height: '100%',
    display: 'flex',
    flexDirection: 'column',
    background: 'var(--background)'
  }}>
      <div style={{
      flex: 1,
      minHeight: 0,
      overflowY: 'auto',
      overflowX: 'hidden'
    }}>
      <header style={{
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
      </header>

      <div style={{
        padding: '12px 24px 8px',
        display: 'flex',
        flexDirection: 'column',
        gap: 22
      }}>
        <DPQuestionTitle title="Qual é o seu endereço?" subtitle="Preencha seu CEP e nós cuidamos do resto." />

        {}
        <div style={{
          display: 'flex',
          flexDirection: 'column',
          gap: 8
        }}>
          <DPUnderlineInput label="CEP" value={formatCep(cep)} onChange={v => setCep(v.replace(/\D/g, '').slice(0, 8))} inputMode="numeric" placeholder="00000-000" autoFocus onFocusChange={handleInputFocus} />
          <div style={{
            minHeight: 22,
            display: 'flex',
            alignItems: 'center'
          }}>
            {cepStatus === 'loading' && <span style={enStatusStyle('muted')}>
                <ENSpinner /> Buscando endereço...
              </span>}
            {cepStatus === 'notfound' && <span style={enStatusStyle('warn')}>
                CEP não encontrado. Confira os números.
              </span>}
            {cepStatus === 'idle' && <a href="https://buscacepinter.correios.com.br/app/endereco/index.php" target="_blank" rel="noopener noreferrer" style={{
              color: 'var(--tenant-primary)',
              textDecoration: 'none',
              fontSize: 13,
              fontWeight: 600,
              letterSpacing: '-0.01em'
            }}>Não sei meu CEP</a>}
          </div>
        </div>

        {}
        {showAddressFields && <div style={{
          display: 'flex',
          flexDirection: 'column',
          gap: 22,
          animation: 'en-reveal .28s ease-out'
        }}>
            <DPUnderlineInput label="Rua / Avenida" value={logradouro} onChange={setLogradouro} placeholder="" onFocusChange={handleInputFocus} />
            <DPUnderlineInput label="Número" value={numero} onChange={setNumero} inputMode="numeric" placeholder="123" onFocusChange={handleInputFocus} />
            <DPUnderlineInput label="Bairro" value={bairro} onChange={setBairro} placeholder="" onFocusChange={handleInputFocus} />
            <div style={{
            display: 'grid',
            gridTemplateColumns: 'minmax(0, 1fr) 88px',
            gap: 16
          }}>
              <div style={{
              minWidth: 0
            }}>
                <DPUnderlineInput label="Cidade" value={localidade} onChange={setLocalidade} placeholder="" onFocusChange={handleInputFocus} />
              </div>
              <div style={{
              minWidth: 0
            }}>
                <ENUFSelect value={uf} onClick={() => setUfSheetOpen(true)} />
              </div>
            </div>
            {}
            <div aria-hidden="true" style={{
            flexShrink: 0,
            height: 360
          }} />
          </div>}
      </div>
      </div>

      <DPCta disabled={!canContinue} onClick={() => canContinue && onContinue && onContinue({
      cep,
      logradouro,
      numero,
      complemento,
      bairro,
      localidade,
      uf
    })} label="Continuar" />

      {}
      <ENUFSheet open={ufSheetOpen} selected={uf} onClose={() => setUfSheetOpen(false)} onPick={v => {
      setUf(v);
      setUfSheetOpen(false);
    }} />

      <style>{`
        @keyframes en-reveal {
          from { opacity: 0; transform: translateY(6px); }
          to   { opacity: 1; transform: translateY(0); }
        }
        @keyframes en-spin { to { transform: rotate(360deg); } }
      `}</style>
    </div>;
}
function enStatusStyle(kind) {
  const map = {
    muted: 'var(--muted-foreground)',
    warn: 'oklch(0.58 0.18 35)'
  };
  return {
    display: 'inline-flex',
    alignItems: 'center',
    gap: 8,
    color: map[kind] || 'var(--foreground)',
    fontSize: 13,
    fontWeight: 500,
    letterSpacing: '-0.01em'
  };
}
function ENSpinner() {
  return <svg width="14" height="14" viewBox="0 0 32 32" style={{
    animation: 'en-spin 0.9s linear infinite'
  }}>
      <circle cx="16" cy="16" r="13" fill="none" stroke="var(--border)" strokeWidth="3" />
      <circle cx="16" cy="16" r="13" fill="none" stroke="var(--tenant-primary)" strokeWidth="3" strokeLinecap="round" strokeDasharray="30 200" />
    </svg>;
}
function ENUFSelect({
  value,
  onClick
}) {
  const filled = !!value;
  return <div style={{
    position: 'relative',
    paddingTop: 20,
    display: 'flex',
    flexDirection: 'column'
  }}>
      <span style={{
      position: 'absolute',
      left: 0,
      top: filled ? 0 : 28,
      fontSize: filled ? 13 : 20,
      fontWeight: 500,
      letterSpacing: '.01em',
      color: 'var(--muted-foreground)',
      pointerEvents: 'none',
      transition: 'top .18s ease, font-size .18s ease'
    }}>Estado (UF)</span>
      <button type="button" onClick={onClick} style={{
      width: '100%',
      height: 44,
      padding: '0 0 6px',
      border: 0,
      background: 'transparent',
      display: 'flex',
      alignItems: 'center',
      gap: 8,
      cursor: 'pointer',
      textAlign: 'left',
      color: 'var(--foreground)'
    }}>
        <span style={{
        flex: 1,
        minWidth: 0,
        fontSize: 20,
        fontWeight: 500,
        letterSpacing: '-0.01em',
        color: filled ? 'var(--foreground)' : 'transparent'
      }}>{filled ? value : 'placeholder'}</span>
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{
        color: 'var(--muted-foreground)',
        flexShrink: 0
      }}>
          <path d="m6 9 6 6 6-6" />
        </svg>
      </button>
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
        transform: 'scaleX(0)',
        transformOrigin: 'left center',
        transition: 'transform .22s cubic-bezier(.4,0,.2,1)'
      }} />
      </div>
    </div>;
}
function ENUFSheet({
  open,
  onClose,
  onPick,
  selected
}) {
  const [ufQuery, setUfQuery] = React.useState('');
  React.useEffect(() => {
    if (open) setUfQuery('');
  }, [open]);
  if (!open) return null;
  const q = ufQuery.trim().toLowerCase();
  const list = q ? BR_UFS.filter(u => u.name.toLowerCase().includes(q) || u.uf.toLowerCase().includes(q)) : BR_UFS;
  return <div role="dialog" aria-modal="true" onClick={onClose} style={{
    position: 'absolute',
    inset: 0,
    zIndex: 30,
    background: 'rgba(10, 19, 32, 0.42)',
    animation: 'bk-overlay-in .18s ease-out'
  }}>
      <div onClick={e => e.stopPropagation()} style={{
      position: 'absolute',
      left: 0,
      right: 0,
      bottom: 0,
      top: 'var(--bk-sheet-top, 132px)',
      background: 'var(--background)',
      borderTopLeftRadius: 24,
      borderTopRightRadius: 24,
      display: 'flex',
      flexDirection: 'column',
      boxShadow: '0 -8px 24px -8px rgb(10 19 32 / 0.15)',
      animation: 'bk-sheet-in .26s cubic-bezier(.32,.72,0,1)',
      overflow: 'hidden',
      paddingBottom: 12
    }}>
        <div style={{
        padding: '10px 0 4px',
        display: 'grid',
        placeItems: 'center',
        flexShrink: 0
      }}>
          <div style={{
          width: 36,
          height: 4,
          borderRadius: 999,
          background: 'var(--border)'
        }} />
        </div>
        <div style={{
        padding: '4px 20px 12px',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        flexShrink: 0
      }}>
          <h2 style={{
          margin: 0,
          fontSize: 17,
          fontWeight: 700,
          letterSpacing: '-0.02em',
          color: 'var(--foreground)'
        }}>
            Estado (UF)
          </h2>
          <button aria-label="Fechar" onClick={onClose} style={{
          width: 32,
          height: 32,
          borderRadius: 999,
          border: 0,
          background: 'var(--muted)',
          cursor: 'pointer',
          display: 'grid',
          placeItems: 'center',
          color: 'var(--foreground)',
          padding: 0
        }}>
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
              <path d="M18 6 6 18" /><path d="m6 6 12 12" />
            </svg>
          </button>
        </div>

        {}
        <div style={{
        padding: '0 20px 12px',
        flexShrink: 0
      }}>
          <div style={{
          display: 'flex',
          alignItems: 'center',
          gap: 10,
          height: 44,
          padding: '0 14px',
          background: 'var(--muted)',
          borderRadius: 12
        }}>
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{
            color: 'var(--muted-foreground)',
            flexShrink: 0
          }}>
              <circle cx="11" cy="11" r="7" />
              <path d="m20 20-3.5-3.5" />
            </svg>
            <input value={ufQuery} onChange={e => setUfQuery(e.target.value)} placeholder="Buscar por estado ou UF" style={{
            flex: 1,
            minWidth: 0,
            height: '100%',
            border: 0,
            background: 'transparent',
            outline: 'none',
            fontFamily: 'inherit',
            fontSize: 15,
            color: 'var(--foreground)'
          }} />
          </div>
        </div>

        {}
        <div style={{
        flex: 1,
        overflowY: 'auto',
        padding: '4px 12px 16px',
        display: 'flex',
        flexDirection: 'column',
        gap: 12
      }}>
          {list.length === 0 && <div style={{
          padding: '32px 16px',
          textAlign: 'center',
          color: 'var(--muted-foreground)',
          fontSize: 14
        }}>
              Nenhum estado encontrado para "<b>{ufQuery}</b>".
            </div>}
          {list.map(u => {
          const isSel = u.uf === selected;
          return <button key={u.uf} type="button" onClick={() => onPick(u.uf)} style={{
            width: '100%',
            display: 'flex',
            alignItems: 'center',
            gap: 16,
            padding: '14px 16px',
            minHeight: 76,
            border: `1.5px solid ${isSel ? 'var(--tenant-primary)' : 'var(--border)'}`,
            borderRadius: 16,
            background: isSel ? 'color-mix(in oklab, var(--tenant-primary), transparent 92%)' : 'var(--background)',
            color: 'var(--foreground)',
            fontFamily: 'inherit',
            cursor: 'pointer',
            textAlign: 'left',
            transition: 'background .15s, border-color .15s'
          }}>
                <span style={{
              flexShrink: 0,
              width: 48,
              height: 48,
              borderRadius: 12,
              background: isSel ? 'var(--background)' : 'var(--muted)',
              display: 'grid',
              placeItems: 'center',
              color: isSel ? 'var(--tenant-primary)' : 'var(--foreground)',
              fontSize: 16,
              fontWeight: 700,
              letterSpacing: 0,
              fontFamily: 'var(--font-mono, monospace)',
              transition: 'background .15s, color .15s'
            }}>{u.uf}</span>
                <div style={{
              flex: 1,
              minWidth: 0,
              fontSize: 16,
              fontWeight: 600,
              letterSpacing: '-0.01em',
              whiteSpace: 'nowrap',
              overflow: 'hidden',
              textOverflow: 'ellipsis'
            }}>{u.name}</div>
                <span style={{
              width: 24,
              height: 24,
              borderRadius: 999,
              border: `1.5px solid ${isSel ? 'var(--tenant-primary)' : 'var(--border)'}`,
              background: isSel ? 'var(--tenant-primary)' : 'transparent',
              display: 'grid',
              placeItems: 'center',
              color: 'var(--tenant-primary-foreground)',
              flexShrink: 0,
              transition: 'all .15s'
            }}>
                  {isSel && <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M20 6 9 17l-5-5" />
                    </svg>}
                </span>
              </button>;
        })}
        </div>
      </div>
    </div>;
}
Object.assign(window, {
  EnderecoScreen,
  ENUFSheet,
  ENUFSelect,
  BR_UFS
});