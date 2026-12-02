const {
  useState: useES,
  useEffect: useEES,
  useRef: useRES
} = React;
const ES_VALOR_MIN = 500;
const ES_VALOR_MAX_FALLBACK = 30000;
const ES_PRAZO_MIN = 6;
const ES_PRAZO_MAX = 84;
const ES_SLIDER_STEP = 250;
const ES_PRAZO_DEBOUNCE_MS = 600;
const ES_PROBE_MS = 900;
const ES_APLICAR_MS = 1100;
const ES_SEGURO_PCT = 0.05;
const ES_PRAZOS_POR_BANCO = {
  c6: [18, 24, 36, 48],
  facta: [24, 36, 48, 60],
  parana: [24],
  'parana-garantias': [24],
  bmg: [24, 36, 48]
};
const ES_PRAZO_GRADE_PADRAO = [12, 24, 36, 48, 60];
const ES_SEGURO_VANTAGENS = {
  c6: [{
    titulo: 'Morte por qualquer causa (até R$ 50 mil)',
    subtitulo: 'Sua família não assume a dívida na sua ausência'
  }, {
    titulo: 'Invalidez permanente total por acidente (até R$ 50 mil)'
  }, {
    titulo: 'Perda de renda (até 4 parcelas de R$ 1.500)'
  }],
  facta: [{
    titulo: 'Quitação total em caso de falecimento',
    subtitulo: 'Sua família não assume a dívida na sua ausência'
  }, {
    titulo: 'Demissão sem justa causa: parcelas pagas no período'
  }, {
    titulo: 'Proteção em imprevistos, conforme a apólice'
  }],
  pan: [{
    titulo: 'Morte por qualquer causa (até R$ 20 mil)'
  }, {
    titulo: 'Invalidez permanente total por acidente (até R$ 20 mil)'
  }, {
    titulo: 'Sorteios mensais de R$ 30 mil'
  }, {
    titulo: 'Assistência residencial completa inclusa'
  }],
  parana: [{
    titulo: 'Morte natural ou acidental (até R$ 30 mil)',
    subtitulo: 'Sua família não assume a dívida na sua ausência'
  }, {
    titulo: 'Invalidez permanente total por acidente (até R$ 30 mil)'
  }, {
    titulo: 'Perda de renda'
  }]
};
ES_SEGURO_VANTAGENS['parana-garantias'] = ES_SEGURO_VANTAGENS.parana;
const ES_PRAZO_RECUSADO = {
  facta: 60
};
const esCurrency = n => new Intl.NumberFormat('pt-BR', {
  style: 'currency',
  currency: 'BRL'
}).format(n);
const esDecimal = n => n.toLocaleString('pt-BR', {
  minimumFractionDigits: 2,
  maximumFractionDigits: 2
});
const esNumberInput = n => n.toLocaleString('pt-BR', {
  maximumFractionDigits: 2
});
const esParse = text => {
  const cleaned = String(text).replace(/[^\d.,]/g, '');
  const n = parseFloat(cleaned.replace(/\./g, '').replace(',', '.'));
  return Number.isFinite(n) ? n : 0;
};
function esValidar(valor, min, max) {
  if (!(valor > 0)) return 'Informe um valor válido';
  if (valor < min) return `Valor mínimo: ${esCurrency(min)}`;
  if (valor > max) return `Valor máximo: ${esCurrency(max)}`;
  return null;
}
function esPrazoOpcoes(bancoId, prazoAtual) {
  const grade = ES_PRAZOS_POR_BANCO[bancoId] || ES_PRAZO_GRADE_PADRAO;
  return [...new Set([...grade, prazoAtual])].filter(p => p >= ES_PRAZO_MIN && p <= ES_PRAZO_MAX).sort((a, b) => a - b);
}
const isGarantiaEligivel = o => o && (o.id === 'parana' || o.id === 'parana-garantias');
const esTaxPct = s => {
  const m = String(s || '').match(/([\d,]+)/);
  return m ? parseFloat(m[1].replace(',', '.')) : 1.95;
};
const esFatorPV = (p, taxPct) => {
  const i = taxPct / 100;
  return i === 0 ? p : (1 - Math.pow(1 + i, -p)) / i;
};
const ES_TENANT_CTA = 'var(--tenant-button, var(--primary))';
function ESSlider({
  value,
  min,
  max,
  step,
  onChange,
  disabled,
  ariaLabel
}) {
  const pct = max > min ? (value - min) / (max - min) * 100 : 0;
  return <div style={{
    position: 'relative',
    height: 20,
    marginTop: 8,
    color: ES_TENANT_CTA,
    opacity: disabled ? 0.5 : 1,
    display: 'flex',
    alignItems: 'center'
  }}>
      <div style={{
      position: 'absolute',
      left: 0,
      right: 0,
      height: 6,
      borderRadius: 999,
      background: 'var(--muted)',
      overflow: 'hidden'
    }}>
        <div style={{
        height: '100%',
        width: `${pct}%`,
        background: 'currentColor'
      }} />
      </div>
      <div style={{
      position: 'absolute',
      left: `calc(${pct}% - ${pct * 0.2}px)`,
      width: 20,
      height: 20,
      borderRadius: 999,
      boxSizing: 'border-box',
      border: '2px solid currentColor',
      background: 'var(--background)',
      boxShadow: '0 1px 2px rgba(10,19,32,.08)',
      pointerEvents: 'none'
    }} />
      <input type="range" aria-label={ariaLabel} disabled={disabled} min={min} max={max} step={step} value={value} onChange={e => onChange(Number(e.target.value))} style={{
      position: 'relative',
      zIndex: 1,
      width: '100%',
      height: 20,
      margin: 0,
      opacity: 0,
      cursor: disabled ? 'not-allowed' : 'pointer'
    }} />
    </div>;
}
function ESSwitch({
  checked,
  onChange,
  ariaLabel
}) {
  return <button type="button" role="switch" aria-checked={checked} aria-label={ariaLabel} onClick={() => onChange(!checked)} style={{
    position: 'relative',
    width: 32,
    height: 18.4,
    flexShrink: 0,
    padding: 0,
    borderRadius: 999,
    border: '1px solid transparent',
    cursor: 'pointer',
    background: checked ? ES_TENANT_CTA : 'var(--input)',
    transition: 'background .15s'
  }}>
      <span style={{
      position: 'absolute',
      top: '50%',
      left: 0,
      width: 16,
      height: 16,
      borderRadius: 999,
      background: 'var(--background)',
      transform: `translate(${checked ? 14 : 0}px, -50%)`,
      transition: 'transform .15s'
    }} />
    </button>;
}
function ESFlowCta({
  disabled,
  onClick,
  children
}) {
  return <button type="button" disabled={disabled} onClick={onClick} style={{
    width: '100%',
    height: 48,
    borderRadius: 999,
    border: 0,
    display: 'inline-flex',
    alignItems: 'center',
    justifyContent: 'center',
    fontFamily: 'inherit',
    fontSize: 15,
    fontWeight: 600,
    letterSpacing: '-0.01em',
    cursor: disabled ? 'default' : 'pointer',
    background: disabled ? 'var(--muted)' : 'var(--tenant-button)',
    color: disabled ? 'var(--muted-foreground)' : 'var(--tenant-button-foreground)',
    boxShadow: disabled ? 'none' : '0 10px 15px -3px rgb(0 0 0 / .1), 0 4px 6px -4px rgb(0 0 0 / .1)'
  }}>{children}</button>;
}
const ESSpinner = () => <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{
  marginRight: 8,
  animation: 'es-spin 1s linear infinite'
}}>
    <path d="M21 12a9 9 0 1 1-6.219-8.56" />
  </svg>;
const ESIconX = () => <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
    <path d="M18 6 6 18" /><path d="m6 6 12 12" />
  </svg>;
const ESIconShieldCheck = ({
  size = 20,
  color
}) => <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color || 'currentColor'} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67 0C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z" /><path d="m9 12 2 2 4-4" />
  </svg>;
const ESIconShieldOff = ({
  size = 20,
  color
}) => <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color || 'currentColor'} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="m2 2 20 20" /><path d="M5 5a1 1 0 0 0-1 1v7c0 5 3.5 7.5 7.67 8.94a1 1 0 0 0 .67.01c2.35-.82 4.48-1.97 5.9-3.71" /><path d="M9.309 3.652A12.252 12.252 0 0 0 11.24 2.28a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1v7a9.784 9.784 0 0 1-.08 1.264" />
  </svg>;
const ESIconShield = () => <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{
  marginRight: 8
}}>
    <path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67 0C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z" />
  </svg>;
function ESSheet({
  label,
  zIndex,
  onDismiss,
  header,
  footer,
  footerStyle,
  bodyStyle,
  children
}) {
  return <div role="dialog" aria-modal="true" aria-label={label} onClick={onDismiss} style={{
    position: 'absolute',
    inset: 0,
    zIndex,
    background: 'rgba(0, 0, 0, 0.5)',
    animation: 'es-overlay-in .2s ease-out',
    display: 'flex',
    flexDirection: 'column',
    justifyContent: 'flex-end'
  }}>
      <div onClick={e => e.stopPropagation()} style={{
      background: 'var(--popover)',
      borderTopLeftRadius: 24,
      borderTopRightRadius: 24,
      display: 'flex',
      flexDirection: 'column',
      maxHeight: '90%',
      overflow: 'hidden',
      animation: 'es-sheet-in .3s cubic-bezier(.32,.72,0,1)'
    }}>
        <div style={{
        padding: '10px 0 4px',
        display: 'flex',
        justifyContent: 'center',
        flexShrink: 0
      }}>
          <span style={{
          width: 36,
          height: 4,
          borderRadius: 999,
          background: 'var(--border)'
        }} />
        </div>
        <div style={{
        flexShrink: 0
      }}>{header}</div>
        <div style={{
        flex: 1,
        minHeight: 0,
        overflowY: 'auto',
        overflowX: 'hidden',
        ...bodyStyle
      }}>{children}</div>
        {footer && <div style={{
        flexShrink: 0,
        background: 'var(--background)',
        padding: '12px 20px 20px',
        ...footerStyle
      }}>{footer}</div>}
      </div>
      <style>{`
        @keyframes es-overlay-in { from { opacity: 0; } to { opacity: 1; } }
        @keyframes es-sheet-in { from { transform: translateY(100%); } to { transform: translateY(0); } }
        @keyframes es-spin { to { transform: rotate(360deg); } }
      `}</style>
    </div>;
}
function ESCloseButton({
  onClick
}) {
  return <button type="button" aria-label="Fechar" onClick={onClick} style={{
    position: 'absolute',
    top: 8,
    right: 12,
    width: 32,
    height: 32,
    borderRadius: 999,
    border: 0,
    background: 'var(--muted)',
    color: 'var(--foreground)',
    display: 'grid',
    placeItems: 'center',
    cursor: 'pointer'
  }}><ESIconX /></button>;
}
function ESToggleRow({
  on,
  iconOn,
  iconOff,
  bgOn,
  bgOff,
  label,
  sub,
  onChange,
  onInfo
}) {
  return <div style={{
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 12
  }}>
      <div style={{
      display: 'flex',
      alignItems: 'center',
      gap: 16
    }}>
        <div style={{
        width: 44,
        height: 44,
        borderRadius: 999,
        flexShrink: 0,
        display: 'grid',
        placeItems: 'center',
        background: on ? bgOn : bgOff
      }}>{on ? iconOn : iconOff}</div>
        <div>
          <p style={{
          margin: 0,
          fontSize: 14,
          fontWeight: 500,
          color: 'var(--foreground)',
          display: 'flex',
          alignItems: 'center',
          gap: 6
        }}>
            {label}
            {onInfo && <button type="button" onClick={onInfo} aria-label={`Sobre ${label}`} style={{
            all: 'unset',
            cursor: 'pointer',
            display: 'inline-flex',
            color: 'var(--tenant-primary)'
          }}>
                <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <circle cx="12" cy="12" r="10" /><line x1="12" y1="16" x2="12" y2="12" /><line x1="12" y1="8" x2="12.01" y2="8" />
                </svg>
              </button>}
          </p>
          <p style={{
          margin: 0,
          fontSize: 14,
          color: 'var(--muted-foreground)'
        }}>{sub}</p>
        </div>
      </div>
      <ESSwitch checked={on} onChange={onChange} ariaLabel={label} />
    </div>;
}
function EditarSimulacaoSheet({
  open,
  offer,
  onClose,
  onApply
}) {
  const o = offer || {};
  const bancoId = o.id;
  const taxPct = esTaxPct(o.tax);
  const garantiaEligivel = isGarantiaEligivel(o);
  const tetoBase = o.editMaxValor || o.valorMax || Math.max(ES_VALOR_MAX_FALLBACK, o.valor || 0);
  const tetoDoPrazo = p => Math.floor(tetoBase * esFatorPV(p, taxPct) / esFatorPV(o.prazo || p, taxPct) / 10) * 10;
  const initialPrazo = o.prazo || 24;
  const temSeguro = !!o.hasInsurance;
  const initialSeguro = temSeguro && !o.semSeguro;
  const initialGarantias = !!o.garantias;
  const [valorText, setValorText] = useES('');
  const [focused, setFocused] = useES(false);
  const [valorTocado, setValorTocado] = useES(false);
  const [erro, setErro] = useES(null);
  const [prazo, setPrazo] = useES(initialPrazo);
  const [seguro, setSeguro] = useES(initialSeguro);
  const [garantias, setGarantias] = useES(initialGarantias);
  const [seguroSheetOpen, setSeguroSheetOpen] = useES(false);
  const [garantiasInfoOpen, setGarantiasInfoOpen] = useES(false);
  const [probando, setProbando] = useES(false);
  const [aplicando, setAplicando] = useES(false);
  const [tetosConhecidos, setTetosConhecidos] = useES({});
  const inputRef = useRES(null);
  const debounceRef = useRES(null);
  const probeSeqRef = useRES(0);
  const tetoComSeguro = tetosConhecidos[prazo] != null ? tetosConhecidos[prazo] : tetoBase;
  const tetoAtual = !temSeguro || seguro ? tetoComSeguro : Math.floor(tetoComSeguro * (1 + ES_SEGURO_PCT) / 10) * 10;
  const valorMin = ES_VALOR_MIN;
  const valorMax = tetoAtual;
  const valorFixo = valorMin >= valorMax;
  const ocupado = probando || aplicando;
  useEES(() => {
    if (!open) return;
    setValorText(esDecimal(o.valorEdicao || o.valor || 0));
    setValorTocado(false);
    setErro(null);
    setPrazo(initialPrazo);
    setSeguro(initialSeguro);
    setGarantias(initialGarantias);
    setSeguroSheetOpen(false);
    setGarantiasInfoOpen(false);
    setProbando(false);
    setAplicando(false);
    setTetosConhecidos({
      [initialPrazo]: tetoBase
    });
    const t = setTimeout(() => inputRef.current && inputRef.current.focus(), 120);
    return () => clearTimeout(t);
  }, [open, o.id]);
  useEES(() => () => debounceRef.current && clearTimeout(debounceRef.current), []);
  if (!open) return null;
  const fechar = () => {
    if (ocupado) return;
    if (debounceRef.current) clearTimeout(debounceRef.current);
    onClose && onClose();
  };
  const mudarValor = text => {
    setValorText(text);
    setValorTocado(true);
    setErro(esValidar(esParse(text), valorMin, valorMax));
  };
  const mudarPrazo = p => {
    setPrazo(p);
    setValorTocado(false);
    setErro(null);
    if (debounceRef.current) clearTimeout(debounceRef.current);
    if (tetosConhecidos[p] != null) {
      probeSeqRef.current += 1;
      setProbando(false);
      setValorText(esDecimal(tetosConhecidos[p]));
      return;
    }
    debounceRef.current = setTimeout(() => {
      probeSeqRef.current += 1;
      const seq = probeSeqRef.current;
      setProbando(true);
      setTimeout(() => {
        if (seq !== probeSeqRef.current) return;
        setProbando(false);
        if (ES_PRAZO_RECUSADO[bancoId] === p) {
          setErro('O banco não ofertou neste prazo. Tente outro.');
          return;
        }
        const teto = tetoDoPrazo(p);
        setTetosConhecidos(prev => ({
          ...prev,
          [p]: teto
        }));
        setValorText(esDecimal(teto));
      }, ES_PROBE_MS);
    }, ES_PRAZO_DEBOUNCE_MS);
  };
  const trocarVariante = comSeguro => {
    if (debounceRef.current) clearTimeout(debounceRef.current);
    probeSeqRef.current += 1;
    setProbando(false);
    setSeguro(comSeguro);
    setValorTocado(false);
    setErro(null);
    setPrazo(initialPrazo);
    setValorText(esDecimal(o.valorEdicao || o.valor || 0));
  };
  const toggleSeguro = () => {
    if (!seguro) {
      trocarVariante(true);
      return;
    }
    setSeguroSheetOpen(true);
  };
  const toggleGarantias = v => {
    setGarantias(v);
    if (garantiaEligivel && !valorTocado) {
      const alvo = v ? o.comValor != null ? o.comValor : o.valor : o.semValor != null ? o.semValor : o.valor;
      if (alvo) setValorText(esDecimal(alvo));
    }
  };
  const aplicar = () => {
    const valor = esParse(valorText);
    if (valorTocado && (valor < valorMin || valor > valorMax)) return;
    const mudou = valorTocado || prazo !== initialPrazo || seguro !== initialSeguro || garantias !== initialGarantias;
    if (!mudou) {
      onClose && onClose();
      return;
    }
    setAplicando(true);
    setTimeout(() => {
      setAplicando(false);
      onApply && onApply({
        valor,
        prazo,
        seguro,
        garantias: garantias && garantiaEligivel
      });
    }, ES_APLICAR_MS);
  };
  const valorNum = esParse(valorText);
  const sliderValor = Math.min(Math.max(valorNum, valorMin), valorMax);
  const exibido = !focused && valorText.trim() ? esDecimal(valorNum) : valorText;
  const opcoes = esPrazoOpcoes(bancoId, initialPrazo);
  const vantagens = ES_SEGURO_VANTAGENS[bancoId] || [];
  return <>
      <ESSheet label="Quanto deseja receber?" zIndex={30} onDismiss={fechar} bodyStyle={{
      padding: '16px 24px'
    }} header={<div style={{
      position: 'relative',
      padding: '8px 40px 0 24px'
    }}>
            <ESCloseButton onClick={fechar} />
            <h2 style={{
        margin: 0,
        fontSize: 20,
        fontWeight: 600,
        lineHeight: 1.4,
        color: 'var(--foreground)'
      }}>
              Quanto deseja receber?
            </h2>
          </div>} footer={<ESFlowCta disabled={ocupado || !!erro || prazo === 0} onClick={aplicar}>
            {ocupado ? <><ESSpinner />Aplicando...</> : 'Aplicar'}
          </ESFlowCta>}>
        <div style={{
        display: 'flex',
        flexDirection: 'column',
        gap: 24
      }}>
          {}
          <div style={{
          display: 'flex',
          flexDirection: 'column'
        }}>
            <div style={{
            display: 'flex',
            alignItems: 'baseline',
            gap: 8
          }}>
              <span style={{
              flexShrink: 0,
              fontSize: 20,
              fontWeight: 500,
              color: 'var(--muted-foreground)'
            }}>R$</span>
              <input ref={inputRef} aria-label="Quanto deseja receber?" aria-invalid={!!erro || undefined} inputMode="decimal" disabled={ocupado || valorFixo} value={exibido} onFocus={() => setFocused(true)} onBlur={() => setFocused(false)} onChange={e => mudarValor(e.target.value)} style={{
              height: 44,
              width: '100%',
              minWidth: 0,
              border: 0,
              background: 'transparent',
              padding: '0 0 6px',
              fontFamily: 'inherit',
              fontSize: 20,
              fontWeight: 500,
              color: 'var(--foreground)',
              outline: 'none',
              caretColor: 'var(--tenant-primary)',
              fontVariantNumeric: 'tabular-nums',
              opacity: ocupado || valorFixo ? 0.5 : 1
            }} />
            </div>
            {valorMax > valorMin && <ESSlider ariaLabel="Quanto deseja receber?" disabled={ocupado} value={sliderValor} min={valorMin} max={valorMax} step={ES_SLIDER_STEP} onChange={v => mudarValor(esNumberInput(v))} />}
            {erro ? <span role="alert" style={{
            marginTop: 6,
            display: 'flex',
            alignItems: 'center',
            gap: 6,
            fontSize: 13,
            color: 'var(--destructive)'
          }}>
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" style={{
              flexShrink: 0
            }}>
                  <circle cx="12" cy="12" r="10" /><line x1="12" y1="8" x2="12" y2="12" /><line x1="12" y1="16" x2="12.01" y2="16" />
                </svg>
                {erro}
              </span> : <span style={{
            marginTop: 6,
            fontSize: 13,
            color: 'var(--muted-foreground)'
          }}>
                {valorFixo ? `Valor fixo de ${esCurrency(valorMax)}` : `De ${esCurrency(valorMin)} a ${esCurrency(valorMax)}`}
              </span>}
          </div>

          {}
          {!window.__editarSemParcelas && <div style={{
          display: 'flex',
          flexDirection: 'column',
          gap: 16
        }}>
            <h3 style={{
            margin: 0,
            fontSize: 20,
            fontWeight: 600,
            lineHeight: 1.4,
            color: 'var(--foreground)'
          }}>
              Em quantas parcelas deseja pagar?
            </h3>
            <div style={{
            display: 'grid',
            gridTemplateColumns: '1fr 1fr',
            gap: 12
          }}>
              {opcoes.map(p => {
              const sel = p === prazo;
              return <button key={p} type="button" aria-pressed={sel} disabled={aplicando} onClick={() => mudarPrazo(p)} style={{
                minHeight: 44,
                padding: '0 16px',
                borderRadius: 999,
                fontFamily: 'inherit',
                fontSize: 14,
                fontWeight: sel ? 600 : 400,
                cursor: aplicando ? 'not-allowed' : 'pointer',
                border: sel ? '1px solid transparent' : '1px solid var(--input)',
                background: sel ? 'var(--tenant-button)' : 'var(--card)',
                color: sel ? 'var(--tenant-button-foreground)' : 'var(--foreground)',
                opacity: aplicando ? 0.5 : 1
              }}>{p}x</button>;
            })}
            </div>
          </div>}
        </div>

        {}
        <div style={{
        marginTop: 32,
        display: 'flex',
        flexDirection: 'column',
        gap: 20
      }}>
          {temSeguro && <ESToggleRow on={seguro} label="Seguro" sub={seguro ? 'Ativo' : 'Desativado'} onChange={toggleSeguro} bgOn="#dcfce7" bgOff="#fef9c3" iconOn={<ESIconShieldCheck color="#16a34a" />} iconOff={<ESIconShieldOff color="#a16207" />} />}
          {}
          {garantiaEligivel && <ESToggleRow on={garantias} label="Garantias" sub={garantias ? 'Ativas' : 'Inativas'} onChange={toggleGarantias} onInfo={() => setGarantiasInfoOpen(true)} bgOn="color-mix(in oklab, var(--tenant-primary) 14%, var(--background))" bgOff="var(--muted)" iconOn={<ESIconShieldCheck color="var(--tenant-primary)" />} iconOff={<ESIconShieldCheck color="var(--muted-foreground)" />} />}
        </div>
      </ESSheet>

      {}
      {seguroSheetOpen && <ESSheet label="Deseja mesmo remover sua proteção?" zIndex={55} onDismiss={() => setSeguroSheetOpen(false)} bodyStyle={{
      padding: '16px 24px',
      display: 'flex',
      flexDirection: 'column',
      gap: 16
    }} footerStyle={{
      padding: '12px 24px 24px',
      display: 'flex',
      flexDirection: 'column',
      gap: 12
    }} header={<div style={{
      position: 'relative',
      padding: '8px 24px 0',
      textAlign: 'center'
    }}>
              <ESCloseButton onClick={() => setSeguroSheetOpen(false)} />
              <div style={{
        display: 'flex',
        justifyContent: 'center',
        marginBottom: 16
      }}>
                <div style={{
          width: 56,
          height: 56,
          borderRadius: 999,
          background: '#fef9c3',
          display: 'grid',
          placeItems: 'center'
        }}>
                  <ESIconShieldOff size={28} color="#a16207" />
                </div>
              </div>
              <h2 style={{
        margin: 0,
        fontSize: 20,
        fontWeight: 600,
        color: 'var(--foreground)'
      }}>
                Deseja mesmo remover sua proteção?
              </h2>
              <p style={{
        margin: '8px 0 0',
        fontSize: 14,
        lineHeight: 1.45,
        color: 'var(--muted-foreground)'
      }}>
                Ao retirar o seguro, você abre mão de benefícios essenciais por um custo mínimo.
              </p>
            </div>} footer={<>
              <ESFlowCta onClick={() => setSeguroSheetOpen(false)}>
                <ESIconShield />Manter Proteção (Recomendado)
              </ESFlowCta>
              <button type="button" onClick={() => {
        trocarVariante(false);
        setSeguroSheetOpen(false);
      }} style={{
        width: '100%',
        height: 48,
        borderRadius: 999,
        cursor: 'pointer',
        border: '1px solid var(--border)',
        background: 'var(--background)',
        color: 'var(--foreground)',
        fontFamily: 'inherit',
        fontSize: 16,
        fontWeight: 600
      }}>
                Seguir sem proteção
              </button>
            </>}>
          {vantagens.map(v => <div key={v.titulo} style={{
        display: 'flex',
        alignItems: 'flex-start',
        gap: 12
      }}>
              <span style={{
          flexShrink: 0,
          marginTop: 2,
          color: 'var(--primary)',
          display: 'inline-flex'
        }}><ESIconShieldCheck /></span>
              <div>
                <p style={{
            margin: 0,
            fontSize: 14,
            fontWeight: 500,
            color: 'var(--foreground)'
          }}>{v.titulo}</p>
                {v.subtitulo && <p style={{
            margin: 0,
            fontSize: 14,
            color: 'var(--muted-foreground)'
          }}>{v.subtitulo}</p>}
              </div>
            </div>)}
        </ESSheet>}

      <GarantiasInfoSheet open={garantiasInfoOpen} onClose={() => setGarantiasInfoOpen(false)} />
    </>;
}
window.EditarSimulacaoSheet = EditarSimulacaoSheet;