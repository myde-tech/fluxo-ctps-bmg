const {
  useState: useStateBK,
  useEffect: useEffectBK,
  useRef: useRefBK
} = React;
const BK_BANKS = [{
  code: '001',
  name: 'Banco do Brasil',
  tint: '#FFE100'
}, {
  code: '104',
  name: 'Caixa Econômica Federal',
  tint: '#0070AF'
}, {
  code: '237',
  name: 'Bradesco',
  tint: '#CC092F'
}, {
  code: '341',
  name: 'Itaú Unibanco',
  tint: '#EC7000'
}, {
  code: '033',
  name: 'Santander',
  tint: '#EC0000'
}, {
  code: '260',
  name: 'Nu Pagamentos (Nubank)',
  tint: '#820AD1'
}, {
  code: '336',
  name: 'C6 Bank',
  tint: '#1F1F1F'
}, {
  code: '077',
  name: 'Banco Inter',
  tint: '#FF7A00'
}, {
  code: '212',
  name: 'Banco Original',
  tint: '#00A859'
}, {
  code: '290',
  name: 'PagBank',
  tint: '#00A99D'
}, {
  code: '380',
  name: 'PicPay',
  tint: '#11C76F'
}, {
  code: '208',
  name: 'BTG Pactual',
  tint: '#0F1A2E'
}, {
  code: '422',
  name: 'Banco Safra',
  tint: '#005AA7'
}, {
  code: '745',
  name: 'Citibank',
  tint: '#003E7E'
}];
function DadosBancariosScreen({
  onContinue,
  onBack,
  needsKeyboard,
  onUsarPix
}) {
  const {
    openFaq
  } = window.useFAQ ? window.useFAQ() : {
    openFaq: () => {}
  };
  const [bank, setBank] = useStateBK(null);
  const [tipo, setTipo] = useStateBK('corrente');
  const [agencia, setAgencia] = useStateBK('');
  const [conta, setConta] = useStateBK('');
  const [sheetOpen, setSheetOpen] = useStateBK(false);
  const [tipoSheetOpen, setTipoSheetOpen] = useStateBK(false);
  const [confirmOpen, setConfirmOpen] = useStateBK(false);
  const [anyFocused, setAnyFocused] = useStateBK(false);
  const [kbVariant, setKbVariant] = useStateBK('numeric');
  const handleInputFocus = React.useCallback((focused, inputMode) => {
    setAnyFocused(focused);
    if (focused) {
      setKbVariant(inputMode === 'numeric' || inputMode === 'decimal' || inputMode === 'tel' ? 'numeric' : 'text');
    }
  }, []);
  useEffectBK(() => {
    if (typeof needsKeyboard === 'function') needsKeyboard(anyFocused && !sheetOpen && !tipoSheetOpen && !confirmOpen, kbVariant);
  }, [anyFocused, kbVariant, sheetOpen, tipoSheetOpen, confirmOpen, needsKeyboard]);
  const digitosConta = conta.replace(/[^0-9xX]/g, '').toUpperCase();
  const digito = digitosConta.slice(-1);
  const contaSemDigito = digitosConta.slice(0, -1);
  const canContinue = !!bank && !!tipo && agencia.trim().length >= 3 && digitosConta.length >= 4;
  return <div data-screen-label="09 Dados bancários" style={{
    height: '100%',
    display: 'flex',
    flexDirection: 'column',
    background: 'var(--background)',
    position: 'relative'
  }}>
      {}
      <div style={{
      flex: 1,
      minHeight: 0,
      overflowY: 'auto',
      overflowX: 'hidden',
      display: 'flex',
      flexDirection: 'column'
    }}>
      {}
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

      {}
      <div style={{
        padding: '12px 24px 8px',
        display: 'flex',
        flexDirection: 'column',
        gap: 22
      }}>
        <DPQuestionTitle title="Onde você quer receber o dinheiro?" subtitle="Informe uma conta no seu nome — o valor cai direto nela." />

        {}
        <BKAccountTypeSelect value={tipo} onClick={() => setTipoSheetOpen(true)} />

        {}
        <BKBankSelect value={bank} onClick={() => setSheetOpen(true)} />

        {}
        <div style={{
          display: 'grid',
          gridTemplateColumns: '1fr',
          gap: 22
        }}>
          <DPUnderlineInput label="Agência (sem dígito)" value={agencia} onChange={v => setAgencia(v.replace(/\D/g, '').slice(0, 6))} inputMode="numeric" placeholder="0000" onFocusChange={handleInputFocus} />
          <DPUnderlineInput label="Conta com dígito" value={conta} onChange={v => {
            const d = v.replace(/[^0-9xX]/g, '').toUpperCase().slice(0, 13);
            setConta(d.length > 1 ? `${d.slice(0, -1)}-${d.slice(-1)}` : d);
          }} inputMode="numeric" placeholder="Conta com dígito" onFocusChange={handleInputFocus} />
        </div>

        {}
        <BKTitularidadeNote />

        {}
        <div aria-hidden="true" style={{
          flexShrink: 0,
          height: 280
        }} />
      </div>
      </div>

      <DPCta disabled={!canContinue} onClick={() => canContinue && setConfirmOpen(true)} label="Continuar" />

      {}
      <BKBankSheet open={sheetOpen} onClose={() => setSheetOpen(false)} onPick={b => {
      setBank(b);
      setSheetOpen(false);
    }} selectedCode={bank ? bank.code : null} />

      {}
      <BKAccountTypeSheet open={tipoSheetOpen} onClose={() => setTipoSheetOpen(false)} onPick={t => {
      setTipo(t);
      setTipoSheetOpen(false);
    }} onUsarPix={onUsarPix && (() => {
      setTipoSheetOpen(false);
      onUsarPix();
    })} selected={tipo} />

      {}
      <BKConfirmSheet open={confirmOpen} onClose={() => setConfirmOpen(false)} bank={bank} tipo={tipo} agencia={agencia} conta={conta} onConfirm={() => {
      setConfirmOpen(false);
      onContinue && onContinue({
        bank,
        tipo,
        agencia,
        conta: contaSemDigito,
        digito
      });
    }} />

      <style>{`
        @keyframes bk-sheet-in {
          from { transform: translateY(100%); }
          to   { transform: translateY(0); }
        }
        @keyframes bk-overlay-in {
          from { opacity: 0; }
          to   { opacity: 1; }
        }
      `}</style>
    </div>;
}
function BKBankSelect({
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
    }}>Banco</span>
      <button type="button" onClick={onClick} style={{
      width: '100%',
      height: 44,
      padding: '0 0 6px',
      border: 0,
      background: 'transparent',
      display: 'flex',
      alignItems: 'center',
      gap: 12,
      cursor: 'pointer',
      textAlign: 'left',
      color: 'var(--foreground)'
    }}>
        {filled ? <>
            <span style={{
          flexShrink: 0,
          width: 26,
          height: 26,
          borderRadius: 8,
          background: value.tint,
          display: 'grid',
          placeItems: 'center',
          color: bkContrastingFg(value.tint),
          fontSize: 11,
          fontWeight: 700,
          letterSpacing: 0,
          fontFamily: 'var(--font-mono, monospace)'
        }}>
              {value.code}
            </span>
            <span style={{
          flex: 1,
          minWidth: 0,
          fontSize: 18,
          fontWeight: 500,
          letterSpacing: '-0.01em',
          whiteSpace: 'nowrap',
          overflow: 'hidden',
          textOverflow: 'ellipsis'
        }}>{value.name}</span>
          </> : <span style={{
        flex: 1,
        fontSize: 20,
        fontWeight: 500,
        color: 'transparent'
      }}>
            placeholder
          </span>}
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
        transform: filled ? 'scaleX(1)' : 'scaleX(0)',
        transformOrigin: 'left center',
        transition: 'transform .22s cubic-bezier(.4,0,.2,1)'
      }} />
      </div>
    </div>;
}
const BK_TIPOS = [{
  value: 'corrente',
  label: 'Conta corrente',
  icon: <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <rect x="2.5" y="5" width="19" height="14" rx="2.5" />
      <path d="M2.5 10h19" />
      <path d="M6 15h3" />
    </svg>
}, {
  value: 'poupanca',
  label: 'Conta poupança',
  icon: <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <path d="M19 7c.83 0 1.5.67 1.5 1.5S19.83 10 19 10" />
      <path d="M3 10c0-3 2.5-5 5.5-5h4c3.5 0 6.5 2.2 6.5 5.5 0 1.6-.7 3-1.8 4l.3 3.5h-3l-.5-1.6c-.5.1-1 .2-1.5.2H10l-.5 1.4h-3l.3-3.4c-2.2-1-3.8-3-3.8-4.6Z" />
      <circle cx="8" cy="10" r="0.6" fill="currentColor" stroke="none" />
      <path d="M12 5V3" />
    </svg>
}];
function BKAccountTypeSelect({
  value,
  onClick
}) {
  const filled = !!value;
  const sel = BK_TIPOS.find(t => t.value === value);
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
    }}>Tipo de conta</span>
      <button type="button" onClick={onClick} style={{
      width: '100%',
      height: 44,
      padding: '0 0 6px',
      border: 0,
      background: 'transparent',
      display: 'flex',
      alignItems: 'center',
      gap: 12,
      cursor: 'pointer',
      textAlign: 'left',
      color: 'var(--foreground)'
    }}>
        {filled ? <span style={{
        flex: 1,
        minWidth: 0,
        fontSize: 18,
        fontWeight: 500,
        letterSpacing: '-0.01em',
        whiteSpace: 'nowrap',
        overflow: 'hidden',
        textOverflow: 'ellipsis'
      }}>{sel ? sel.label : ''}</span> : <span style={{
        flex: 1,
        fontSize: 20,
        fontWeight: 500,
        color: 'transparent'
      }}>placeholder</span>}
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
        transform: filled ? 'scaleX(1)' : 'scaleX(0)',
        transformOrigin: 'left center',
        transition: 'transform .22s cubic-bezier(.4,0,.2,1)'
      }} />
      </div>
    </div>;
}
function BKAccountTypeSheet({
  open,
  onClose,
  onPick,
  selected,
  onUsarPix
}) {
  if (!open) return null;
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
            Tipo de conta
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
        <div style={{
        padding: '4px 12px',
        display: 'flex',
        flexDirection: 'column',
        gap: 12
      }}>
          {BK_TIPOS.map(t => {
          const isSel = t.value === selected;
          return <button key={t.value} type="button" onClick={() => onPick(t.value)} style={{
            width: '100%',
            display: 'flex',
            alignItems: 'center',
            gap: 16,
            padding: '20px 18px',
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
              transition: 'background .15s, color .15s'
            }}>
                  {t.icon}
                </span>
                <div style={{
              flex: 1,
              minWidth: 0,
              fontSize: 17,
              fontWeight: 600,
              letterSpacing: '-0.01em'
            }}>{t.label}</div>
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
          {}
          <div role="note" style={{
          display: 'flex',
          gap: 10,
          alignItems: 'flex-start',
          padding: '12px 14px',
          margin: '4px 4px 0',
          borderRadius: 12,
          background: 'var(--muted)',
          border: '1px solid var(--border)'
        }}>
            <span style={{
            flexShrink: 0,
            width: 22,
            height: 22,
            borderRadius: 999,
            background: 'var(--background)',
            border: '1px solid var(--border)',
            display: 'grid',
            placeItems: 'center',
            color: 'var(--muted-foreground)',
            marginTop: 1
          }}>
              <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="12" cy="12" r="10" />
                <path d="M12 16v-4" />
                <path d="M12 8h.01" />
              </svg>
            </span>
            <div style={{
            minWidth: 0,
            fontSize: 12.5,
            lineHeight: 1.45,
            color: 'var(--muted-foreground)'
          }}>
              <span style={{
              color: 'var(--foreground)',
              fontWeight: 600
            }}>Conta salário não é aceita.</span>
              {' '}Por regra do Banco Central, ela só recebe depósitos do seu empregador.
              Use uma conta corrente ou poupança no seu CPF.
            </div>
          </div>

          {}
          {onUsarPix && <button type="button" onClick={onUsarPix} style={{
          width: '100%',
          marginTop: 14,
          padding: '12px 8px',
          border: 0,
          background: 'transparent',
          color: 'var(--muted-foreground)',
          fontFamily: 'inherit',
          fontSize: 13,
          fontWeight: 600,
          cursor: 'pointer',
          display: 'inline-flex',
          alignItems: 'center',
          justifyContent: 'center',
          gap: 7
        }}>
              Continuar com PIX
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" style={{
            flexShrink: 0
          }}>
                <path d="m9 18 6-6-6-6" />
              </svg>
            </button>}
        </div>
      </div>
    </div>;
}
function BKConfirmSheet({
  open,
  onClose,
  onConfirm,
  bank,
  tipo,
  agencia,
  conta
}) {
  if (!open) return null;
  const tipoLabel = (BK_TIPOS.find(t => t.value === tipo) || {}).label || tipo || '—';
  const contaFmt = conta || '—';
  const rows = [['Banco', bank ? bank.name || bank.label : '—'], ['Tipo de conta', tipoLabel], ['Agência', agencia || '—'], ['Conta', contaFmt]];
  return <div role="dialog" aria-modal="true" aria-label="Confirme seus dados bancários" onClick={onClose} style={{
    position: 'absolute',
    inset: 0,
    zIndex: 40,
    background: 'rgba(10, 19, 32, 0.42)',
    animation: 'bk-overlay-in .18s ease-out'
  }}>
      <div onClick={e => e.stopPropagation()} style={{
      position: 'absolute',
      left: 0,
      right: 0,
      bottom: 0,
      maxHeight: '90%',
      background: 'var(--background)',
      borderTopLeftRadius: 24,
      borderTopRightRadius: 24,
      display: 'flex',
      flexDirection: 'column',
      boxShadow: '0 -8px 24px -8px rgb(10 19 32 / 0.15)',
      animation: 'bk-sheet-in .26s cubic-bezier(.32,.72,0,1)',
      overflow: 'hidden'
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
        alignItems: 'flex-start',
        justifyContent: 'space-between',
        gap: 12,
        flexShrink: 0
      }}>
          <div style={{
          minWidth: 0
        }}>
            <h2 style={{
            margin: 0,
            fontSize: 17,
            fontWeight: 700,
            letterSpacing: '-0.02em',
            color: 'var(--foreground)'
          }}>
              Confirme seus dados bancários
            </h2>
            <p style={{
            margin: '4px 0 0',
            fontSize: 14,
            lineHeight: 1.45,
            color: 'var(--muted-foreground)'
          }}>
              A conta informada deve estar vinculada ao CPF utilizado na simulação.
            </p>
          </div>
          <button aria-label="Fechar" onClick={onClose} style={{
          width: 32,
          height: 32,
          borderRadius: 999,
          border: 0,
          flexShrink: 0,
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

        <div style={{
        padding: '0 24px 4px',
        overflowY: 'auto',
        flex: '0 1 auto'
      }}>
          <div style={{
          border: '1px solid var(--border)',
          borderRadius: 12,
          overflow: 'hidden'
        }}>
            {rows.map(([label, value], i) => <div key={label} style={{
            display: 'flex',
            alignItems: 'baseline',
            justifyContent: 'space-between',
            gap: 16,
            padding: '12px 16px',
            borderTop: i === 0 ? 'none' : '1px solid var(--border)'
          }}>
                <span style={{
              fontSize: 14,
              color: 'var(--muted-foreground)',
              flexShrink: 0
            }}>
                  {label}
                </span>
                <span style={{
              fontSize: 14,
              fontWeight: 500,
              color: 'var(--foreground)',
              textAlign: 'right',
              maxWidth: '60%',
              wordBreak: 'break-word'
            }}>
                  {value}
                </span>
              </div>)}
          </div>
        </div>

        <div style={{
        padding: '16px 24px calc(16px + env(safe-area-inset-bottom, 0px))',
        display: 'flex',
        flexDirection: 'column',
        gap: 12,
        flexShrink: 0
      }}>
          <button type="button" onClick={onConfirm} style={{
          width: '100%',
          height: 52,
          borderRadius: 999,
          border: 0,
          background: 'var(--tenant-primary)',
          color: 'var(--tenant-primary-foreground, #fff)',
          fontSize: 16,
          fontWeight: 600,
          fontFamily: 'inherit',
          cursor: 'pointer'
        }}>
            Confirmar e continuar
          </button>
          <button type="button" onClick={onClose} style={{
          width: '100%',
          height: 52,
          borderRadius: 999,
          border: '1.5px solid var(--border)',
          background: 'var(--background)',
          color: 'var(--foreground)',
          fontSize: 16,
          fontWeight: 600,
          fontFamily: 'inherit',
          cursor: 'pointer'
        }}>
            Corrigir dados
          </button>
        </div>
      </div>
    </div>;
}
function BKAccountTypeSegment({
  value,
  onChange
}) {
  const opts = [{
    value: 'corrente',
    label: 'Conta corrente'
  }, {
    value: 'poupanca',
    label: 'Conta poupança'
  }];
  return <div style={{
    display: 'flex',
    flexDirection: 'column',
    gap: 10
  }}>
      <span style={{
      fontSize: 13,
      fontWeight: 500,
      color: 'var(--muted-foreground)',
      letterSpacing: '.01em'
    }}>Tipo de conta</span>
      <div style={{
      display: 'grid',
      gridTemplateColumns: '1fr 1fr',
      gap: 10
    }}>
        {opts.map(o => {
        const isSel = o.value === value;
        return <button key={o.value} type="button" onClick={() => onChange(o.value)} style={{
          minHeight: 56,
          padding: '12px 14px',
          borderRadius: 14,
          border: `1.5px solid ${isSel ? 'var(--tenant-primary)' : 'var(--border)'}`,
          background: isSel ? 'color-mix(in oklab, var(--tenant-primary), transparent 92%)' : 'var(--background)',
          color: 'var(--foreground)',
          fontFamily: 'inherit',
          fontSize: 15,
          fontWeight: 500,
          letterSpacing: '-0.01em',
          cursor: 'pointer',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: 10,
          transition: 'background .15s, border-color .15s',
          textAlign: 'left'
        }}>
              <span>{o.label}</span>
              <span style={{
            width: 20,
            height: 20,
            borderRadius: 999,
            border: `1.5px solid ${isSel ? 'var(--tenant-primary)' : 'var(--border)'}`,
            background: isSel ? 'var(--tenant-primary)' : 'transparent',
            display: 'grid',
            placeItems: 'center',
            color: 'var(--tenant-primary-foreground)',
            flexShrink: 0,
            transition: 'all .15s'
          }}>
                {isSel && <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M20 6 9 17l-5-5" />
                  </svg>}
              </span>
            </button>;
      })}
      </div>
    </div>;
}
function BKTitularidadeNote() {
  return <div style={{
    display: 'flex',
    gap: 10,
    alignItems: 'flex-start',
    padding: '12px 14px',
    borderRadius: 12,
    background: 'var(--muted)',
    border: '1px solid var(--border)'
  }}>
      <span style={{
      flexShrink: 0,
      width: 28,
      height: 28,
      borderRadius: 999,
      background: 'var(--background)',
      border: '1px solid var(--border)',
      display: 'grid',
      placeItems: 'center',
      color: 'var(--tenant-primary)'
    }}>
        <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67 0C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1Z" />
          <path d="m9 12 2 2 4-4" />
        </svg>
      </span>
      <div style={{
      minWidth: 0
    }}>
        <div style={{
        fontSize: 13,
        fontWeight: 600,
        color: 'var(--foreground)',
        letterSpacing: '-0.01em',
        marginBottom: 2
      }}>
          Conta no seu nome
        </div>
        <div style={{
        fontSize: 12,
        color: 'var(--muted-foreground)',
        lineHeight: 1.45
      }}>
          Por exigência do banco, o crédito só pode ser depositado em uma conta
          com o mesmo CPF do contrato.
        </div>
      </div>
    </div>;
}
function BKBankSheet({
  open,
  onClose,
  onPick,
  selectedCode
}) {
  const [query, setQuery] = useStateBK('');
  const inputRef = useRefBK(null);
  useEffectBK(() => {
    if (open) {
      setQuery('');
    }
  }, [open]);
  if (!open) return null;
  const q = query.trim().toLowerCase();
  const list = q ? BK_BANKS.filter(b => b.name.toLowerCase().includes(q) || b.code.includes(q)) : BK_BANKS;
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
      overflow: 'hidden'
    }}>
        {}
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

        {}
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
        }}>Escolha seu banco</h2>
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
            <input ref={inputRef} value={query} onChange={e => setQuery(e.target.value)} placeholder="Buscar por nome ou código" style={{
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
              Nenhum banco encontrado para "<b>{query}</b>".
            </div>}
          {list.map(b => {
          const isSel = b.code === selectedCode;
          return <button key={b.code} type="button" onClick={() => onPick(b)} style={{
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
              background: b.tint,
              display: 'grid',
              placeItems: 'center',
              color: bkContrastingFg(b.tint),
              fontSize: 13,
              fontWeight: 700,
              fontFamily: 'var(--font-mono, monospace)',
              letterSpacing: 0
            }}>{b.code}</span>
                <div style={{
              flex: 1,
              minWidth: 0,
              fontSize: 16,
              fontWeight: 600,
              letterSpacing: '-0.01em',
              whiteSpace: 'nowrap',
              overflow: 'hidden',
              textOverflow: 'ellipsis'
            }}>{b.name}</div>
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
function bkContrastingFg(hex) {
  const h = (hex || '').replace('#', '');
  if (h.length !== 6) return '#fff';
  const r = parseInt(h.slice(0, 2), 16);
  const g = parseInt(h.slice(2, 4), 16);
  const b = parseInt(h.slice(4, 6), 16);
  const lum = (0.2126 * r + 0.7152 * g + 0.0722 * b) / 255;
  return lum > 0.62 ? '#0A1320' : '#fff';
}
Object.assign(window, {
  DadosBancariosScreen
});