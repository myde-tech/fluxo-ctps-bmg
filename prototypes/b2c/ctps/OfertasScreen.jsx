const {
  useState: useSO,
  useEffect: useEO
} = React;
const OFERTAS = [{
  id: 'tenant',
  bank: 'Proposta tenant',
  logo: '__tenant__',
  valor: 3300,
  parcela: 184.20,
  valorMax: 5200,
  parcelaMax: 290.31,
  prazo: 24,
  tax: '1,85% a.m.',
  cet: '27,42%',
  firstDue: '10/06/2026',
  best: true,
  hasInsurance: true
}, {
  id: 'pan',
  bank: 'Banco Pan',
  logo: 'assets/banco-bradesco-icon.svg',
  valor: 3120,
  parcela: 178.40,
  valorMax: 4800,
  parcelaMax: 274.46,
  prazo: 24,
  tax: '1,92% a.m.',
  cet: '28,21%',
  firstDue: '10/06/2026',
  hasInsurance: true
}, {
  id: 'c6',
  bank: 'Banco C6',
  logo: 'assets/banco-c6.svg',
  valor: 3240,
  parcela: 189.50,
  valorMax: 5000,
  parcelaMax: 292.44,
  prazo: 24,
  tax: '1,89% a.m.',
  cet: '27,84%',
  firstDue: '10/06/2026',
  hasInsurance: true,
  approximate: true
}, {
  id: 'parana',
  bank: 'Paraná Banco',
  logo: 'assets/banco-parana.svg',
  valor: 2900,
  parcela: 192.15,
  valorMax: 4600,
  parcelaMax: 263.36,
  prazo: 24,
  tax: '4,10% a.m.',
  cet: '61,80%',
  firstDue: '10/06/2026',
  hasInsurance: true,
  comValor: 3200,
  comTax: '1,99% a.m.',
  comCet: '26,60%'
}, {
  id: 'facta',
  bank: 'Facta',
  logo: 'assets/banco-facta.svg',
  valor: 2800,
  parcela: 172.30,
  valorMax: 4200,
  parcelaMax: 258.45,
  prazo: 18,
  tax: '2,08% a.m.',
  cet: '29,12%',
  firstDue: '10/06/2026',
  hasInsurance: true
}, {
  id: 'bem',
  bank: 'Bem Promotora - Banrisul',
  logo: 'assets/banco-bem-banrisul.png',
  valor: 3050,
  parcela: 181.75,
  valorMax: 4900,
  parcelaMax: 279.60,
  prazo: 24,
  tax: '1,94% a.m.',
  cet: '28,55%',
  firstDue: '10/06/2026',
  hasInsurance: true
}, {
  id: 'bmg',
  bank: 'Banco BMG',
  logo: 'assets/bmg-simbolo.svg',
  valor: 3150,
  parcela: 186.90,
  valorMax: 4700,
  parcelaMax: 278.85,
  prazo: 24,
  tax: '1,95% a.m.',
  cet: '28,70%',
  firstDue: '10/06/2026',
  hasInsurance: true
}];
const brl = n => 'R$ ' + n.toLocaleString('pt-BR', {
  minimumFractionDigits: 2,
  maximumFractionDigits: 2
});
const GARANTIA_RATE_DELTA_OS = 0.46;
const pmtOS = (valor, prazo, taxPct) => {
  const i = (taxPct || 1.95) / 100;
  if (i === 0) return valor / prazo;
  return valor * i / (1 - Math.pow(1 + i, -prazo));
};
const parseTaxOS = s => {
  const m = String(s || '').match(/([\d,]+)/);
  return m ? parseFloat(m[1].replace(',', '.')) : 1.95;
};
const SEGURO_PCT_OS = 0.05;
const aplicarSeguroOS = (o, semSeguro) => ({
  ...o,
  semSeguro,
  valorSeguro: o.hasInsurance && !semSeguro ? Math.round(o.valor * SEGURO_PCT_OS * 100) / 100 : 0,
  parcela: semSeguro ? o.parcela / (1 + SEGURO_PCT_OS) : o.parcela
});
const fmtTaxOS = n => n.toLocaleString('pt-BR', {
  minimumFractionDigits: 2,
  maximumFractionDigits: 2
}) + '% a.m.';
const T_PARCIAL_AT = 1400;
const T_CONCLUIDO_AT = 2800;
const T_SLOW_HINT_AT = 6000;
function OfertasScreen({
  edicaoAberta = null,
  onSelect,
  onEdit,
  demoStatus,
  banks,
  editVariant,
  dualOffer,
  ctaSlotFor,
  blurValues,
  ctaLabel,
  offlineBanks,
  hideHeader,
  maisProdutos = null,
  extraSlotFor = null,
  cestaSlotFor = null,
  valoresEditaveis = false,
  rotuloEdicao = 'Personalizar'
}) {
  const [editTarget, setEditTarget] = useSO(edicaoAberta);
  const [reseed, setReseed] = useSO(0);
  const [personalization, setPersonalization] = useSO({});
  const [garantiasCardOpen, setGarantiasCardOpen] = useSO(false);
  const handleOpenEdit = offer => {
    setEditTarget(offer);
    if (onEdit) onEdit(offer);
  };
  const handleApply = ({
    valor,
    prazo,
    seguro,
    garantias
  }) => {
    if (editTarget) {
      setPersonalization(prev => ({
        ...prev,
        [editTarget.id]: {
          valor,
          prazo,
          seguro,
          garantias
        }
      }));
    }
    setEditTarget(null);
  };
  const withPersonalization = o => {
    const p = personalization[o.id];
    const isParana = o.id === 'parana';
    const garantiasOn = p ? !!p.garantias : isParana;
    const semSeguro = !!(o.hasInsurance && p && p.seguro === false);
    const prazo = p && p.prazo ? p.prazo : o.prazo;
    const semTax = o.tax,
      comTax = o.comTax || o.tax;
    const semValor = o.valor,
      comValor = o.comValor != null ? o.comValor : o.valor;
    const defaultValor = isParana && garantiasOn ? comValor : semValor;
    const valor = p && p.valor ? p.valor : defaultValor;
    let next = {
      ...o,
      valor,
      prazo
    };
    if (p) Object.assign(next, {
      editada: true,
      rotuloValor: null,
      valorEdicao: null
    });
    if (isParana && garantiasOn) {
      next.garantias = true;
      next.baseTax = semTax;
      next.tax = comTax;
      next.cet = o.comCet || o.cet;
      next.parcela = pmtOS(valor, prazo, parseTaxOS(comTax));
    } else if (p && (valor !== o.valor || prazo !== o.prazo)) {
      next.parcela = pmtOS(valor, prazo, parseTaxOS(semTax));
    }
    return aplicarSeguroOS(next, semSeguro);
  };
  const buildParanaVariant = (base, withGarantias) => {
    const id = withGarantias ? 'parana-garantias' : 'parana';
    const p = personalization[id];
    const garantiasOn = p ? !!p.garantias : withGarantias;
    const semSeguro = !!(base.hasInsurance && p && p.seguro === false);
    const prazo = p && p.prazo ? p.prazo : base.prazo;
    const semTax = base.tax,
      comTax = base.comTax || base.tax;
    const semValor = base.valor,
      comValor = base.comValor != null ? base.comValor : base.valor;
    const defaultValor = garantiasOn ? comValor : semValor;
    const valor = p && p.valor ? p.valor : defaultValor;
    const tax = garantiasOn ? comTax : semTax;
    let next = {
      ...base,
      id,
      valor,
      prazo,
      tax,
      parcela: pmtOS(valor, prazo, parseTaxOS(tax)),
      garantias: garantiasOn,
      cet: garantiasOn ? base.comCet || base.cet : base.cet,
      semTax,
      comTax,
      semValor,
      comValor,
      baseTax: semTax
    };
    return aplicarSeguroOS(next, semSeguro);
  };
  const {
    openFaq
  } = window.useFAQ ? window.useFAQ() : {
    openFaq: () => {}
  };
  const initialStatus = demoStatus === 'slow' ? 'running' : demoStatus || 'running';
  const [status, setStatus] = useSO(initialStatus);
  const [showSlow, setShowSlow] = useSO(demoStatus === 'slow');
  useEO(() => {
    if (!demoStatus) return;
    setStatus(demoStatus === 'slow' ? 'running' : demoStatus);
    setShowSlow(demoStatus === 'slow');
  }, [demoStatus]);
  useEO(() => {
    if (demoStatus) return;
    const t1 = setTimeout(() => setStatus('parcial'), T_PARCIAL_AT);
    const t2 = setTimeout(() => setStatus('concluido'), T_CONCLUIDO_AT);
    const t3 = setTimeout(() => setShowSlow(true), T_SLOW_HINT_AT);
    return () => [t1, t2, t3].forEach(clearTimeout);
  }, [demoStatus]);
  const isDone = status === 'concluido';
  const isParcial = status === 'parcial';
  const isEmpty = status === 'sem_ofertas';
  const isTimeout = status === 'timeout';
  const isError = isEmpty || isTimeout;
  const enabledIds = Array.isArray(banks) && banks.length > 0 ? banks : null;
  const [tenantBrand, setTenantBrand] = useSO({
    name: typeof window !== 'undefined' && window.__tenantName || 'BMG',
    icon: typeof window !== 'undefined' && (window.__cardLogoOverride || window.__logoOverride) || null
  });
  useEO(() => {
    const h = () => setTenantBrand({
      name: window.__tenantName || 'BMG',
      icon: window.__cardLogoOverride || window.__logoOverride || null
    });
    window.addEventListener('logo-override-changed', h);
    return () => window.removeEventListener('logo-override-changed', h);
  }, []);
  const baseOffers = (enabledIds ? enabledIds.map(id => OFERTAS.find(o => o.id === id)).filter(Boolean) : OFERTAS).map(o => o.id === 'tenant' ? {
    ...o,
    bank: tenantBrand.name,
    tenantIcon: tenantBrand.icon
  } : o).map(o => Array.isArray(offlineBanks) && offlineBanks.includes(o.id) ? {
    ...o,
    offline: true
  } : o);
  const isSingle = baseOffers.length === 1;
  const cardCount = baseOffers.length;
  const visibleOffers = isDone ? baseOffers : isParcial ? baseOffers.slice(0, 1) : [];
  const skeletonCount = isDone ? 0 : isParcial ? Math.max(baseOffers.length - 1, 0) : isError ? 0 : baseOffers.length;
  return <div data-screen-label="03 Ofertas" style={{
    height: '100%',
    display: 'flex',
    flexDirection: 'column',
    background: 'var(--background)'
  }}>
      <div style={{
      flex: 1,
      overflowY: 'auto',
      overflowX: 'hidden',
      minHeight: 0
    }}>
        <header style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '12px 20px 12px',
        position: 'relative',
        background: 'var(--background)'
      }}>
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
        padding: '4px 20px 28px',
        display: 'flex',
        flexDirection: 'column',
        gap: 16
      }}>
          {}
          {!hideHeader && <div style={{
          display: 'flex',
          flexDirection: 'column',
          gap: 6,
          padding: '4px 2px 0'
        }}>
            <h1 style={{
            margin: 0,
            fontSize: 22,
            fontWeight: 700,
            letterSpacing: '-0.02em',
            color: 'var(--foreground)',
            lineHeight: 1.2,
            textWrap: 'pretty'
          }}>
              {isTimeout ? 'A consulta demorou demais' : isEmpty ? 'Nenhuma oferta disponível agora' : isDone ? cardCount === 1 ? 'Encontramos 1 oferta para você!' : `Encontramos ${cardCount} ofertas para você!` : isParcial ? 'Encontramos sua oferta' : 'Buscando suas melhores ofertas'}
            </h1>
            <p style={{
            margin: 0,
            fontSize: 14,
            color: 'var(--muted-foreground)',
            lineHeight: 1.5
          }}>
              {isTimeout ? 'Os bancos parceiros não responderam a tempo. Tente novamente.' : isEmpty ? 'Não encontramos crédito disponível para o seu perfil neste momento.' : isDone ? dualOffer ? 'Para cada banco, mostramos o valor que você pediu e o valor máximo disponível para saque.' : 'Escolha a melhor para você. Sua proposta é gerada após a seleção.' : isParcial ? 'Continuamos buscando mais ofertas em outros bancos.' : 'Comparando bancos parceiros em tempo real.'}
            </p>
          </div>}

          {}
          {showSlow && !isDone && !isError && <div style={{
          padding: '11px 14px',
          borderRadius: 14,
          background: 'var(--muted)',
          border: '1px solid var(--border)',
          fontSize: 12.5,
          color: 'var(--muted-foreground)',
          display: 'flex',
          gap: 8,
          alignItems: 'flex-start',
          animation: 'lc-fade-in .4s ease'
        }}>
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{
            flexShrink: 0,
            marginTop: 1
          }}>
                <circle cx="12" cy="12" r="10" />
                <polyline points="12 6 12 12 16 14" />
              </svg>
              <span>Estamos consultando vários bancos. Pode levar até 3 minutos.</span>
              <style>{`@keyframes lc-fade-in { from { opacity: 0; transform: translateY(-4px); } to { opacity: 1; transform: translateY(0); } }`}</style>
            </div>}

          {}
          {visibleOffers.map((o, i) => {
          if (!dualOffer && o.id === 'parana') {
            const sem = buildParanaVariant(o, false);
            return <CardEnter key={o.id} delay={i * 70}>
                  <OfertaCard o={sem} onPick={onSelect} onEdit={handleOpenEdit} solo={isSingle} onShowGarantias={() => setGarantiasCardOpen(true)} ctaSlot={ctaSlotFor ? ctaSlotFor(sem) : undefined} extraSlot={extraSlotFor ? extraSlotFor(sem) : null} cestaSlot={cestaSlotFor ? cestaSlotFor(sem) : null} blurValues={blurValues} ctaLabel={ctaLabel} valoresEditaveis={valoresEditaveis} rotuloEdicao={rotuloEdicao} />
                </CardEnter>;
          }
          const po = withPersonalization(o);
          return <CardEnter key={o.id} delay={i * 70}>
                {dualOffer ? <OfferPair o={po} onPick={onSelect} onEdit={handleOpenEdit} onShowGarantias={() => setGarantiasCardOpen(true)} /> : <OfertaCard o={po} onPick={onSelect} onEdit={handleOpenEdit} solo={isSingle} onShowGarantias={() => setGarantiasCardOpen(true)} ctaSlot={ctaSlotFor ? ctaSlotFor(po) : undefined} extraSlot={extraSlotFor ? extraSlotFor(po) : null} cestaSlot={cestaSlotFor ? cestaSlotFor(po) : null} blurValues={blurValues} ctaLabel={ctaLabel} valoresEditaveis={valoresEditaveis} rotuloEdicao={rotuloEdicao} />}
              </CardEnter>;
        })}

          {}
          {Array.from({
          length: skeletonCount
        }).map((_, i) => <SkeletonCard key={`sk-${i}`} delay={i * 90} />)}

          {isDone && maisProdutos ? maisProdutos : null}

          {}
          {isError && <ErrorPanel kind={isTimeout ? 'timeout' : 'empty'} onRetry={() => {
          setStatus('running');
          setShowSlow(false);
        }} />}
        </div>
      </div>

      {}
      <EditarSimulacaoSheet open={!!editTarget} offer={editTarget} variant={editVariant || 'sheet'} onClose={() => setEditTarget(null)} onApply={handleApply} />

      {}
      <GarantiasInfoSheet open={garantiasCardOpen} onClose={() => setGarantiasCardOpen(false)} />
    </div>;
}
function BradescoIcon({
  size = 22
}) {
  const src = window.resolveAsset ? window.resolveAsset('assets/banco-bradesco-icon.svg') : 'assets/banco-bradesco-icon.svg';
  return <img src={src} alt="Bradesco" style={{
    height: size,
    width: 'auto',
    objectFit: 'contain',
    display: 'block'
  }} />;
}
function OfertaCard({
  o,
  onPick,
  onEdit,
  solo,
  offerTag,
  onShowGarantias,
  ctaSlot,
  extraSlot = null,
  cestaSlot = null,
  blurValues,
  ctaLabel,
  valoresEditaveis = false,
  rotuloEdicao = 'Personalizar'
}) {
  const [open, setOpen] = useSO(false);
  const {
    openFaq
  } = window.useFAQ ? window.useFAQ() : {
    openFaq: () => {}
  };
  const isOffline = blurValues || !!o.offline;
  const total = (o.parcela * o.prazo).toLocaleString('pt-BR', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2
  });
  const isMax = offerTag === 'max';
  const isReq = offerTag === 'requested';
  const zonaEditavel = valoresEditaveis && !isOffline && !!onEdit;
  const abrirEdicao = () => onEdit && onEdit(o);
  const zonaProps = zonaEditavel ? {
    role: 'button',
    tabIndex: 0,
    'aria-label': `Editar valor e parcelas da oferta ${o.bank}`,
    onClick: abrirEdicao,
    onKeyDown: e => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        abrirEdicao();
      }
    }
  } : {};
  return <div style={{
    position: 'relative',
    background: 'var(--card)',
    borderRadius: 26,
    border: isMax ? '1.5px solid var(--tenant-primary)' : '1px solid var(--border)',
    boxShadow: isMax ? '0 1px 2px rgba(10,19,32,0.04), 0 16px 34px -12px color-mix(in oklab, var(--tenant-primary), transparent 55%)' : '0 1px 2px rgba(10,19,32,0.04), 0 12px 28px -10px rgba(10,19,32,0.10)',
    padding: 18,
    display: 'flex',
    flexDirection: 'column',
    gap: 14
  }}>
      {offerTag && <div style={{
      display: 'inline-flex',
      alignItems: 'center',
      gap: 6,
      alignSelf: 'flex-start',
      height: 24,
      padding: '0 11px 0 9px',
      borderRadius: 999,
      background: isMax ? 'var(--tenant-primary)' : 'var(--muted)',
      color: isMax ? 'var(--tenant-button-foreground, #fff)' : 'var(--muted-foreground)',
      border: isMax ? '0' : '1px solid var(--border)',
      fontSize: 11,
      fontWeight: 600,
      letterSpacing: '0.01em',
      lineHeight: 1
    }}>
          {isMax ? <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
              <line x1="12" y1="19" x2="12" y2="5" /><polyline points="5 12 12 5 19 12" />
            </svg> : <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
              <circle cx="12" cy="12" r="9" /><path d="M12 8v4l2.5 2.5" />
            </svg>}
          {isMax ? 'Valor máximo' : 'Valor aproximado'}
        </div>}

      <div style={{
      display: 'flex',
      alignItems: 'center',
      gap: 10
    }}>
        <div style={{
        width: 32,
        height: 32,
        borderRadius: '50%',
        background: '#fff',
        border: '1px solid var(--border)',
        display: 'grid',
        placeItems: 'center',
        overflow: 'hidden',
        flexShrink: 0
      }}>
          {o.logo === '__tenant__' ? o.tenantIcon ? <img src={o.tenantIcon} alt="" style={{
          width: '78%',
          height: '78%',
          objectFit: 'contain'
        }} /> : <div style={{
          width: '78%',
          height: '78%',
          display: 'grid',
          placeItems: 'center'
        }}>
                <MarcaLogo height={14} maxWidth={24} />
              </div> : solo && o.id === 'pan' ? <BradescoIcon size={22} /> : <img src={window.resolveAsset ? window.resolveAsset(o.logo) : o.logo} alt="" style={{
          width: '78%',
          height: '78%',
          objectFit: 'contain'
        }} />}
        </div>
        <div style={{
        minWidth: 0,
        flex: 1,
        fontSize: 15,
        fontWeight: 600,
        color: 'var(--foreground)',
        letterSpacing: '-0.01em'
      }}>
          {o.bank}
        </div>
        {o.hasInsurance && !o.semSeguro && <SeguroBadge />}
      </div>

      <div {...zonaProps} style={{
      display: 'flex',
      flexDirection: 'column',
      gap: 14,
      cursor: zonaEditavel ? 'pointer' : undefined,
      borderRadius: 12,
      WebkitTapHighlightColor: 'transparent'
    }}>
      <div style={{
        position: 'relative',
        background: isMax ? 'color-mix(in oklab, var(--tenant-primary), transparent 92%)' : 'var(--muted)',
        borderRadius: 12,
        padding: '16px 14px 14px',
        textAlign: 'center'
      }}>
        {}
        {zonaEditavel && <span aria-hidden="true" style={{
          position: 'absolute',
          top: 8,
          right: 8,
          width: 28,
          height: 28,
          borderRadius: 999,
          display: 'grid',
          placeItems: 'center',
          background: 'var(--background)',
          border: '1px solid var(--border)',
          color: 'var(--tenant-primary)'
        }}>
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M17 3a2.85 2.83 0 1 1 4 4L7.5 20.5 2 22l1.5-5.5Z" />
            </svg>
          </span>}
        <div style={{
          fontSize: 10,
          fontWeight: 500,
          letterSpacing: '.06em',
          textTransform: 'uppercase',
          color: isMax ? 'var(--tenant-primary)' : 'var(--muted-foreground)',
          marginBottom: 2
        }}>
          {isMax ? 'Disponível para saque' : isReq ? 'Valor solicitado' : o.rotuloValor || 'Você recebe'}
        </div>
        <div aria-hidden={isOffline || undefined} style={{
          fontSize: 30,
          fontWeight: 700,
          color: 'var(--foreground)',
          letterSpacing: '-0.025em',
          fontVariantNumeric: 'tabular-nums',
          lineHeight: 1,
          filter: isOffline ? 'blur(16px)' : 'none',
          userSelect: isOffline ? 'none' : undefined,
          transition: 'filter .5s ease'
        }}>
          {brl(o.valor).replace(/,\d{2}$/, '')}<span style={{
            fontSize: 20,
            color: 'var(--foreground)',
            fontWeight: 600
          }}>{brl(o.valor).slice(-3)}</span>
        </div>
        {isOffline && <>
            <span style={{
            position: 'absolute',
            width: 1,
            height: 1,
            padding: 0,
            margin: -1,
            overflow: 'hidden',
            clip: 'rect(0,0,0,0)',
            whiteSpace: 'nowrap',
            border: 0
          }}>Valor disponível após autorizar a oferta</span>
            <div style={{
            marginTop: 4,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: 4,
            fontSize: 11,
            fontWeight: 500,
            color: 'var(--muted-foreground)'
          }}>
              <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" style={{
              flexShrink: 0
            }}>
                <rect x="3" y="11" width="18" height="11" rx="2" />
                <path d="M7 11V7a5 5 0 0 1 10 0v4" />
              </svg>
              Desbloqueie para ver o valor
            </div>
            <div style={{
            marginTop: 2,
            fontSize: 11,
            fontWeight: 500,
            textAlign: 'center',
            color: 'var(--muted-foreground)'
          }}>
              sem compromisso
            </div>
          </>}
        {isMax && <div style={{
          marginTop: 8,
          fontSize: 11.5,
          color: 'var(--muted-foreground)',
          lineHeight: 1.3
        }}>
            Limite total aprovado neste banco
          </div>}
        {o.approximate && !isMax && <div style={{
          marginTop: 8,
          fontSize: 11.5,
          color: 'var(--muted-foreground)',
          lineHeight: 1.3,
          letterSpacing: '0'
        }}>
            Simulação aproximada
          </div>}
        {o.garantias && <div style={{
          display: 'flex',
          justifyContent: 'center',
          marginTop: 12
        }}>
            <button type="button" onClick={e => {
            e.stopPropagation();
            onShowGarantias && onShowGarantias(o);
          }} style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: 7,
            height: 28,
            padding: '0 12px 0 10px',
            borderRadius: 999,
            border: 0,
            cursor: 'pointer',
            fontFamily: 'inherit',
            background: 'color-mix(in oklab, var(--tenant-primary) 14%, var(--background))',
            color: 'var(--tenant-primary)',
            fontSize: 12,
            fontWeight: 600,
            letterSpacing: '0.005em'
          }}>
              <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
                <path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67 0C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1Z" />
                <path d="m9 12 2 2 4-4" />
              </svg>
              Com garantias
              <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{
              opacity: .8
            }}>
                <circle cx="12" cy="12" r="10" /><line x1="12" y1="16" x2="12" y2="12" /><line x1="12" y1="8" x2="12.01" y2="8" />
              </svg>
            </button>
          </div>}
      </div>

      <div style={{
        display: 'grid',
        gridTemplateColumns: '1fr 1fr 1fr',
        gap: 0,
        filter: isOffline ? 'blur(6px)' : 'none',
        transition: 'filter .5s ease'
      }}>
        <OfertaCell label="Prazo" value={`${o.prazo}x`} />
        <OfertaCell label="Parcela" value={brl(o.parcela)} />
        <OfertaCell label="Taxa" value={o.tax.replace(' a.m.', '')} />
      </div>
      </div>

      <div style={{
      display: 'flex',
      flexDirection: 'column',
      gap: open ? 10 : 0
    }}>
        <button onClick={() => setOpen(!open)} aria-expanded={open} style={{
        background: 'transparent',
        border: 0,
        padding: '4px 2px',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        cursor: 'pointer',
        fontFamily: 'inherit',
        color: 'var(--muted-foreground)',
        fontSize: 13,
        fontWeight: 500,
        paddingTop: 4
      }}>
          <span>Entenda sua proposta</span>
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{
          transform: open ? 'rotate(180deg)' : 'rotate(0)',
          transition: 'transform .22s'
        }}>
            <polyline points="6 9 12 15 18 9" />
          </svg>
        </button>
        {open && <div style={{
        display: 'flex',
        flexDirection: 'column',
        gap: 8,
        fontSize: 13,
        color: 'var(--muted-foreground)',
        padding: '2px 2px 4px',
        filter: isOffline ? 'blur(6px)' : 'none',
        transition: 'filter .5s ease'
      }}>
            <OfertaRow label="Primeira parcela" value={o.firstDue} />
            {}
            {o.hasInsurance && <OfertaRow label="Seguro" value={o.semSeguro ? '' : brl(o.valorSeguro)} />}
            <OfertaRow label="Taxa de juros" value={o.tax} />
            <OfertaRow label="CET (ao ano)" value={o.cet} />
            <OfertaRow label="Total a pagar" value={`R$ ${total}`} />
            {o.hasInsurance && o.semSeguro && <p style={{
          margin: 0,
          display: 'flex',
          alignItems: 'flex-start',
          gap: 6,
          fontSize: 12,
          color: '#a16207'
        }}>
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{
            flexShrink: 0,
            marginTop: 2
          }}>
                  <path d="m2 2 20 20" /><path d="M5 5a1 1 0 0 0-1 1v7c0 5 3.5 7.5 7.67 8.94a1 1 0 0 0 .67.01c2.35-.82 4.48-1.97 5.9-3.71" /><path d="M9.309 3.652A12.252 12.252 0 0 0 11.24 2.28a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1v7a9.784 9.784 0 0 1-.08 1.264" />
                </svg>
                <span>Sem proteção em caso de imprevistos.</span>
              </p>}
            {o.garantias && <div style={{
          marginTop: 4,
          borderRadius: 12,
          border: '1px solid color-mix(in oklab, var(--tenant-primary) 18%, var(--border))',
          background: 'color-mix(in oklab, var(--tenant-primary) 5%, var(--background))',
          padding: '10px 12px',
          display: 'flex',
          flexDirection: 'column',
          gap: 7
        }}>
              <span style={{
            fontSize: 12,
            fontWeight: 700,
            color: 'var(--foreground)',
            letterSpacing: '-0.005em'
          }}>
                Valores do seu FGTS que ficarão retidos
              </span>
              <OfertaRow label="Verba rescisória" value="35%" />
              <OfertaRow label="Multa rescisória" value="R$ 1.000,00" />
              <OfertaRow label="Saldo FGTS" value="-" />
            </div>}
            {!o.garantias && <div style={{
          display: 'flex',
          justifyContent: 'center',
          marginTop: 4
        }}>
              <div style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: 8,
            padding: '9px 16px',
            borderRadius: 14,
            background: 'var(--muted)',
            border: '1px solid var(--border)',
            color: 'var(--muted-foreground)',
            fontSize: 12.5,
            lineHeight: 1.4,
            textAlign: 'center'
          }}>
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" style={{
              flexShrink: 0
            }}>
                  <path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67 0C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1Z" />
                </svg>
                <span style={{
              fontWeight: 600
            }}>
                  Esta oferta não compromete suas garantias.{' '}
                  <span onClick={openFaq} style={{
                color: 'var(--tenant-primary)',
                fontWeight: 600,
                textDecoration: 'underline',
                textUnderlineOffset: 2,
                cursor: 'pointer',
                whiteSpace: 'nowrap'
              }}>
                    Saiba mais
                  </span>
                </span>
              </div>
            </div>}
          </div>}
      </div>

      {extraSlot}

      {}
      {ctaSlot ? ctaSlot : <div style={{
      display: 'flex',
      flexDirection: 'column',
      gap: 10
    }}>
        {}
        {!isOffline && <button type="button" onClick={() => onEdit && onEdit(o)} aria-label={`${rotuloEdicao} ${rotuloEdicao === 'Personalizar' ? 'oferta ' : ''}${o.bank}`} style={{
        width: '100%',
        height: 44,
        padding: '0 20px',
        borderRadius: 999,
        border: '1px solid var(--border)',
        background: 'var(--background)',
        color: 'var(--foreground)',
        cursor: 'pointer',
        fontFamily: 'inherit',
        fontWeight: 600,
        fontSize: 14,
        display: 'inline-flex',
        alignItems: 'center',
        justifyContent: 'center',
        gap: 8
      }}>
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M17 3a2.85 2.83 0 1 1 4 4L7.5 20.5 2 22l1.5-5.5Z" />
          </svg>
          {rotuloEdicao}
        </button>}
        {isOffline ? null : cestaSlot}
        <button onClick={() => onPick && onPick(o)} style={{
        width: '100%',
        minWidth: 0,
        height: 48,
        borderRadius: 999,
        border: 0,
        background: 'var(--tenant-button)',
        color: 'var(--tenant-button-foreground)',
        fontFamily: 'inherit',
        fontWeight: 600,
        fontSize: 14,
        cursor: 'pointer',
        display: 'inline-flex',
        alignItems: 'center',
        justifyContent: 'center',
        gap: 6,
        padding: '0 12px',
        whiteSpace: 'nowrap',
        overflow: 'hidden',
        textOverflow: 'ellipsis'
      }}>
          {}
          {isOffline && <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" style={{
          flexShrink: 0
        }}>
              <rect x="3" y="11" width="18" height="11" rx="2" />
              <path d="M7 11V7a5 5 0 0 1 10 0v4" />
            </svg>}
          {isOffline ? 'Desbloquear' : ctaLabel || 'Continuar'}
          {!isOffline && <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" style={{
          flexShrink: 0
        }}>
              <line x1="5" y1="12" x2="19" y2="12" />
              <polyline points="12 5 19 12 12 19" />
            </svg>}
        </button>
      </div>}
    </div>;
}
function ParanaPair({
  base,
  build,
  onPick,
  onEdit,
  onShowGarantias
}) {
  const sem = build(base, false);
  const com = build(base, true);
  return <div style={{
    display: 'flex',
    flexDirection: 'column',
    gap: 16
  }}>
      <OfertaCard o={sem} onPick={onPick} onEdit={onEdit} onShowGarantias={onShowGarantias} />
      <OfertaCard o={com} onPick={onPick} onEdit={onEdit} onShowGarantias={onShowGarantias} />
    </div>;
}
function OfferPair({
  o,
  onPick,
  onEdit,
  onShowGarantias
}) {
  const full = aplicarSeguroOS({
    ...o,
    valor: o.valorMax || o.valor,
    parcela: o.parcelaMax || o.parcela
  }, !!o.semSeguro);
  return <div style={{
    display: 'flex',
    flexDirection: 'column',
    gap: 16
  }}>
      <OfertaCard o={o} onPick={onPick} onEdit={onEdit} onShowGarantias={onShowGarantias} offerTag="requested" />
      <OfertaCard o={full} onPick={onPick} onEdit={onEdit} onShowGarantias={onShowGarantias} offerTag="max" />
    </div>;
}
function SeguroBadge() {
  return <span style={{
    flexShrink: 0,
    display: 'inline-flex',
    alignItems: 'center',
    gap: 4,
    height: 22,
    padding: '0 8px 0 7px',
    borderRadius: 999,
    background: 'var(--success-bg)',
    color: 'var(--success-fg)',
    border: '1px solid var(--success-border)',
    fontSize: 11,
    fontWeight: 600,
    letterSpacing: '0.005em',
    lineHeight: 1
  }}>
      <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
        <path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67 0C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1Z" />
        <path d="m9 12 2 2 4-4" />
      </svg>
      Com Seguro
    </span>;
}
function OfertaCell({
  label,
  value
}) {
  return <div style={{
    padding: '2px 8px',
    textAlign: 'center'
  }}>
      <div style={{
      fontSize: 10,
      color: 'var(--muted-foreground)',
      textTransform: 'uppercase',
      letterSpacing: '.05em',
      marginBottom: 3
    }}>{label}</div>
      <div style={{
      fontSize: 14,
      fontWeight: 600,
      color: 'var(--foreground)',
      fontVariantNumeric: 'tabular-nums'
    }}>{value}</div>
    </div>;
}
function OfertaRow({
  label,
  value
}) {
  return <div style={{
    display: 'flex',
    justifyContent: 'space-between',
    gap: 10
  }}>
      <span>{label}</span>
      <span style={{
      color: 'var(--foreground)',
      fontWeight: 500,
      fontVariantNumeric: 'tabular-nums'
    }}>{value}</span>
    </div>;
}
function SkeletonCard({
  delay = 0
}) {
  return <div style={{
    background: 'var(--card)',
    borderRadius: 26,
    border: '1px solid var(--border)',
    padding: 18,
    display: 'flex',
    flexDirection: 'column',
    gap: 14,
    animation: `lc-fade-in-up .45s cubic-bezier(.4,0,.2,1) both`,
    animationDelay: `${delay}ms`
  }}>
      <div style={{
      display: 'flex',
      alignItems: 'center',
      gap: 10
    }}>
        <Shimmer w={32} h={32} round />
        <Shimmer w={92} h={14} />
        <div style={{
        marginLeft: 'auto'
      }}><Shimmer w={68} h={16} radius={999} /></div>
      </div>
      <div style={{
      background: 'var(--muted)',
      borderRadius: 12,
      padding: '20px 14px 22px',
      display: 'grid',
      placeItems: 'center',
      gap: 6
    }}>
        <Shimmer w={70} h={9} />
        <Shimmer w={150} h={26} />
      </div>
      <div style={{
      display: 'grid',
      gridTemplateColumns: '1fr 1fr 1fr',
      gap: 8
    }}>
        {[0, 1, 2].map(i => <div key={i} style={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        gap: 4
      }}>
            <Shimmer w={36} h={8} />
            <Shimmer w={52} h={14} />
          </div>)}
      </div>
      <Shimmer w="100%" h={48} radius={999} />
      <style>{`@keyframes lc-fade-in-up { from { opacity: 0; transform: translateY(10px); } to { opacity: 1; transform: translateY(0); } }`}</style>
    </div>;
}
function Shimmer({
  w,
  h,
  round,
  radius
}) {
  return <div style={{
    width: typeof w === 'number' ? `${w}px` : w,
    height: `${h}px`,
    borderRadius: round ? '50%' : radius || 6,
    background: `linear-gradient(90deg,
        color-mix(in oklab, var(--muted), transparent 0%) 0%,
        color-mix(in oklab, var(--muted), var(--foreground) 8%) 50%,
        color-mix(in oklab, var(--muted), transparent 0%) 100%)`,
    backgroundSize: '200% 100%',
    animation: 'lc-shimmer 1.4s linear infinite'
  }}>
      <style>{`@keyframes lc-shimmer { 0% { background-position: -200% 0; } 100% { background-position: 200% 0; } }`}</style>
    </div>;
}
function CardEnter({
  children,
  delay = 0
}) {
  return <div style={{
    animation: 'lc-card-in .5s cubic-bezier(.4,0,.2,1) both',
    animationDelay: `${delay}ms`
  }}>
      {children}
      <style>{`@keyframes lc-card-in { from { opacity: 0; transform: translateY(14px) scale(.98); } to { opacity: 1; transform: translateY(0) scale(1); } }`}</style>
    </div>;
}
function ErrorPanel({
  kind,
  onRetry
}) {
  const isEmpty = kind === 'empty';
  return <div style={{
    background: 'var(--card)',
    border: '1px solid var(--border)',
    borderRadius: 22,
    padding: '22px 20px 20px',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    gap: 12,
    textAlign: 'center'
  }}>
      <div style={{
      width: 52,
      height: 52,
      borderRadius: '50%',
      background: 'var(--muted)',
      display: 'grid',
      placeItems: 'center',
      color: 'var(--muted-foreground)'
    }}>
        {isEmpty ? <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <circle cx="11" cy="11" r="7" /><line x1="16" y1="16" x2="21" y2="21" />
          </svg> : <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <circle cx="12" cy="12" r="10" /><polyline points="12 6 12 12 16 14" />
          </svg>}
      </div>
      <p style={{
      margin: 0,
      fontSize: 13,
      color: 'var(--muted-foreground)',
      lineHeight: 1.5,
      maxWidth: 280
    }}>
        {isEmpty ? 'Você pode tentar novamente mais tarde ou revisar seus dados cadastrais.' : 'Sua conexão pode estar instável. Verifique sua internet e tente novamente.'}
      </p>
      <button onClick={onRetry} style={{
      marginTop: 4,
      height: 44,
      padding: '0 24px',
      borderRadius: 999,
      border: 0,
      background: 'var(--tenant-button)',
      color: 'var(--tenant-button-foreground)',
      fontFamily: 'inherit',
      fontSize: 14,
      fontWeight: 600,
      cursor: 'pointer',
      display: 'inline-flex',
      alignItems: 'center',
      gap: 6
    }}>
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
          <polyline points="1 4 1 10 7 10" /><path d="M3.51 15a9 9 0 1 0 2.13-9.36L1 10" />
        </svg>
        Tentar novamente
      </button>
    </div>;
}
Object.assign(window, {
  OfertasScreen,
  OfertaCard,
  OfertaCell,
  OfertaRow,
  SeguroBadge,
  OFERTAS,
  brl
});