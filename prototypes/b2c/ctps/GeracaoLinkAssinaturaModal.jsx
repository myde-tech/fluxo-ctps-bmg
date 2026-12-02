const {
  useState: useStateGL,
  useEffect: useEffectGL
} = React;
const GL_AMBER = '#F59E0B';
function GeracaoLinkAssinaturaModal({
  open,
  onComplete,
  onClose,
  bank = 'Banco C6',
  bankLogo = null,
  valor = 5645.72,
  durationMs = 5000,
  startReady = false,
  externalIcon = true,
  celebrateOnOpen = false,
  extra = null
}) {
  const [phase, setPhase] = useStateGL(startReady ? 'ready' : 'loading');
  const [submitting, setSubmitting] = useStateGL(false);
  const [now, setNow] = useStateGL(() => new Date());
  useEffectGL(() => {
    if (!open) return;
    const id = setInterval(() => setNow(new Date()), 1000);
    return () => clearInterval(id);
  }, [open]);
  useEffectGL(() => {
    if (!open) return;
    setSubmitting(false);
    if (startReady) {
      setPhase('ready');
      return;
    }
    setPhase('loading');
    const t = setTimeout(() => setPhase('ready'), durationMs);
    return () => clearTimeout(t);
  }, [open, durationMs, startReady]);
  const CELEBRATE_MS = 1150;
  const SWAP_MS = 460;
  const [act, setAct] = useStateGL(celebrateOnOpen ? 'celebrando' : 'pronto');
  useEffectGL(() => {
    if (!open) return;
    if (!celebrateOnOpen) {
      setAct('pronto');
      return;
    }
    setAct('celebrando');
    const t1 = setTimeout(() => setAct('trocando'), CELEBRATE_MS);
    const t2 = setTimeout(() => setAct('pronto'), CELEBRATE_MS + SWAP_MS);
    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
    };
  }, [open, celebrateOnOpen]);
  const celebrating = act === 'celebrando';
  const showContent = act === 'pronto';
  if (!open) return null;
  const tenantLogo = typeof window !== 'undefined' ? window.__logoOverride : null;
  const handleAssinar = () => {
    if (phase !== 'ready' || submitting) return;
    setSubmitting(true);
    setTimeout(() => onComplete && onComplete(), 220);
  };
  const valorFmt = 'R$ ' + Number(valor).toLocaleString('pt-BR', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2
  });
  const endOfDay = new Date(now);
  endOfDay.setHours(23, 59, 59, 999);
  const msLeft = Math.max(0, endOfDay - now);
  const totalSec = Math.floor(msLeft / 1000);
  const hLeft = Math.floor(totalSec / 3600);
  const mLeft = Math.floor(totalSec % 3600 / 60);
  const sLeft = totalSec % 60;
  const pad = n => String(n).padStart(2, '0');
  const countdown = hLeft > 0 ? `${hLeft}h ${pad(mLeft)}min ${pad(sLeft)}s` : mLeft > 0 ? `${mLeft}min ${pad(sLeft)}s` : `${sLeft}s`;
  const isLoading = phase === 'loading';
  return <div role="dialog" aria-modal="true" aria-labelledby="gl-title" style={{
    position: 'absolute',
    inset: 0,
    zIndex: 50,
    background: 'var(--background)',
    display: 'flex',
    flexDirection: 'column',
    animation: 'gl-modal-in .22s ease-out'
  }}>
      {}
      <div style={{
      padding: '14px 16px',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'flex-end',
      flexShrink: 0
    }}>
        <button type="button" onClick={onClose || onComplete} aria-label="Fechar" style={{
        ...glStagger(showContent, 0.24),
        width: 38,
        height: 38,
        borderRadius: '50%',
        background: 'var(--background)',
        border: '1px solid var(--border)',
        boxShadow: '0 1px 3px rgba(10,19,32,.08)',
        display: 'grid',
        placeItems: 'center',
        color: 'var(--foreground)',
        cursor: 'pointer',
        padding: 0
      }}>
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
            <line x1="18" y1="6" x2="6" y2="18" />
            <line x1="6" y1="6" x2="18" y2="18" />
          </svg>
        </button>
      </div>

      {}
      <div style={{
      flex: 1,
      minHeight: 0,
      overflowY: 'auto',
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      padding: '18px 24px 0',
      gap: 20
    }}>
        {}
        <div style={{
        position: 'relative',
        flexShrink: 0,
        width: 96,
        height: 96
      }}>
          {}
          {celebrating && <span aria-hidden="true" style={{
          position: 'absolute',
          inset: 0,
          borderRadius: '50%',
          border: '3px solid var(--success-fg)',
          animation: 'gl-ok-ring .9s cubic-bezier(.2,.8,.2,1) both'
        }} />}

          {}
          {act !== 'pronto' && <div role={celebrating ? 'status' : undefined} aria-live={celebrating ? 'polite' : undefined} style={{
          position: 'absolute',
          inset: 0,
          borderRadius: '50%',
          background: 'var(--success-fg)',
          color: '#fff',
          display: 'grid',
          placeItems: 'center',
          animation: celebrating ? 'gl-ok-pop .5s cubic-bezier(.34,1.56,.64,1) both' : `gl-ok-out ${SWAP_MS}ms cubic-bezier(.4,0,.2,1) both`
        }}>
              <svg width="46" height="46" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                <path d="M20 6 9 17l-5-5" style={{
              strokeDasharray: 30,
              strokeDashoffset: 30,
              animation: 'gl-ok-check .42s cubic-bezier(.2,.8,.2,1) .18s forwards'
            }} />
              </svg>
              <span style={{
            position: 'absolute',
            width: 1,
            height: 1,
            overflow: 'hidden',
            clip: 'rect(0,0,0,0)',
            whiteSpace: 'nowrap'
          }}>Tudo certo, sua assinatura está liberada</span>
            </div>}

          {}
          {act !== 'pronto' && <span aria-hidden="true" style={{
          position: 'absolute',
          top: 'calc(100% + 18px)',
          left: '50%',
          transform: 'translateX(-50%)',
          whiteSpace: 'nowrap'
        }}>
              <span style={{
            display: 'inline-block',
            fontSize: 21,
            fontWeight: 700,
            letterSpacing: '-0.02em',
            color: 'var(--success-fg)',
            animation: celebrating ? 'gl-ok-pop .46s cubic-bezier(.34,1.56,.64,1) .12s both' : `gl-ok-out ${SWAP_MS}ms cubic-bezier(.4,0,.2,1) both`
          }}>
                Tudo certo!
              </span>
            </span>}

          {}
          <div style={{
          position: 'absolute',
          inset: 0,
          borderRadius: '50%',
          background: '#fff',
          boxShadow: '0 4px 16px rgba(10,19,32,.10), 0 1px 3px rgba(10,19,32,.06)',
          display: 'grid',
          placeItems: 'center',
          overflow: 'hidden',
          opacity: celebrating ? 0 : 1,
          animation: act === 'trocando' ? `gl-logo-in ${SWAP_MS}ms cubic-bezier(.34,1.4,.64,1) both` : 'none'
        }}>
            {tenantLogo ? <img src={tenantLogo} alt="" style={{
            width: '62%',
            height: '62%',
            objectFit: 'contain'
          }} /> : <span style={{
            fontSize: 24,
            fontWeight: 800,
            letterSpacing: '-0.02em',
            color: 'var(--tenant-primary)'
          }}>S</span>}
          </div>

          {}
          {!celebrating && <div style={{
          position: 'absolute',
          bottom: 2,
          right: 2,
          width: 24,
          height: 24,
          borderRadius: '50%',
          background: GL_AMBER,
          border: '3px solid var(--background)',
          animation: act === 'trocando' ? 'gl-badge-in .42s cubic-bezier(.34,1.56,.64,1) .16s both' : 'none'
        }} />}
        </div>

        {}
        <span style={{
        display: 'inline-flex',
        alignItems: 'center',
        gap: 7,
        padding: '7px 14px',
        borderRadius: 999,
        background: 'var(--warning-bg, #FEF6E0)',
        color: 'var(--warning-fg, #B45309)',
        fontSize: 11,
        fontWeight: 700,
        letterSpacing: '.08em',
        textTransform: 'uppercase',
        ...glStagger(showContent, 0)
      }}>
          <span style={{
          width: 6,
          height: 6,
          borderRadius: 999,
          background: GL_AMBER
        }} />
          Último passo
        </span>

        {}
        <div style={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        gap: 10,
        textAlign: 'center',
        marginTop: -4,
        ...glStagger(showContent, 0.07)
      }}>
          <h2 id="gl-title" style={{
          margin: 0,
          fontSize: 22,
          fontWeight: 700,
          letterSpacing: '-0.02em',
          color: 'var(--foreground)',
          lineHeight: 1.25
        }}>
            Você está quase lá
          </h2>
          <p style={{
          margin: 0,
          fontSize: 14.5,
          color: 'var(--muted-foreground)',
          lineHeight: 1.5,
          textWrap: 'pretty',
          maxWidth: 320
        }}>
            Falta pouco para você receber {valorFmt}
          </p>
        </div>

        {extra ? <div style={{
        width: '100%',
        maxWidth: 340,
        ...glStagger(showContent, 0.1)
      }}>{extra}</div> : null}

        {}
        {extra ? null : <ul style={{
        listStyle: 'none',
        margin: '8px 0 0',
        padding: 0,
        display: 'flex',
        flexDirection: 'column',
        gap: 18,
        alignItems: 'stretch',
        width: '100%',
        maxWidth: 340,
        ...glStagger(showContent, 0.14)
      }}>
          <li style={glBulletStyle}>
            <span style={glBulletIconStyle}>
              <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="12" cy="12" r="10" />
                <polyline points="12 6 12 12 16 14" />
              </svg>
            </span>
            <div style={glBulletTextStyle}>
              <span style={glBulletTitleStyle}>Corra para não perder a oportunidade</span>
              <span style={glBulletLabelStyle}>Oferta disponível apenas hoje</span>
              <span style={{
              ...glBulletLabelStyle,
              fontVariantNumeric: 'tabular-nums'
            }}>
                Termina em <strong style={{
                color: 'var(--foreground)',
                fontWeight: 700
              }}>{countdown}</strong>
              </span>
            </div>
          </li>
          <li style={glBulletStyle}>
            <span style={glBulletIconStyle}>
              <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z" />
                <path d="m9 12 2 2 4-4" />
              </svg>
            </span>
            <div style={glBulletTextStyle}>
              <span style={glBulletTitleStyle}>Fique tranquilo</span>
              <span style={glBulletLabelStyle}>
                Você ainda poderá revisar todas as condições antes de assinar sua proposta.
              </span>
            </div>
          </li>
        </ul>}
      </div>

      {}
      <div style={{
      padding: '12px 16px 20px',
      flexShrink: 0,
      display: 'flex',
      flexDirection: 'column',
      gap: 12,
      ...glStagger(showContent, 0.2)
    }}>
        {}
        <button type="button" onClick={onClose || onComplete} style={{
        width: '100%',
        height: 54,
        borderRadius: 999,
        border: '1px solid var(--border)',
        background: 'var(--background)',
        color: 'var(--foreground)',
        fontFamily: 'inherit',
        fontWeight: 700,
        fontSize: 15,
        letterSpacing: '-0.005em',
        cursor: 'pointer'
      }}>
          Ver minhas propostas
        </button>

        {isLoading ? (<div style={{
        width: '100%',
        height: 42,
        borderRadius: 999,
        background: 'var(--muted)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        gap: 4,
        fontSize: 13,
        fontWeight: 500,
        color: 'var(--muted-foreground)'
      }}>
            Gerando o seu link de formalização
            <span style={{
          display: 'inline-flex',
          gap: 3,
          marginLeft: 3
        }}>
              <span style={glDotStyle(0)} />
              <span style={glDotStyle(0.18)} />
              <span style={glDotStyle(0.36)} />
            </span>
          </div>) : (<button type="button" onClick={handleAssinar} disabled={submitting} style={{
        width: '100%',
        height: 54,
        borderRadius: 999,
        border: 0,
        background: 'var(--tenant-button)',
        color: 'var(--tenant-button-foreground)',
        fontFamily: 'inherit',
        fontWeight: 700,
        fontSize: 15,
        letterSpacing: '-0.005em',
        cursor: 'pointer',
        display: 'inline-flex',
        alignItems: 'center',
        justifyContent: 'center',
        gap: 10,
        animation: 'gl-explainer-in .3s ease-out both',
        transition: 'transform .12s ease'
      }} onMouseDown={e => {
        if (!submitting) e.currentTarget.style.transform = 'scale(0.985)';
      }} onMouseUp={e => {
        e.currentTarget.style.transform = 'scale(1)';
      }} onMouseLeave={e => {
        e.currentTarget.style.transform = 'scale(1)';
      }}>
            Assinar e finalizar
            {externalIcon && <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
                <path d="M15 3h6v6" />
                <path d="M10 14 21 3" />
                <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
              </svg>}
          </button>)}
      </div>

      <style>{`
        @keyframes gl-modal-in {
          from { opacity: 0; }
          to   { opacity: 1; }
        }
        @keyframes gl-dot-bounce {
          0%, 80%, 100% { transform: translateY(0); opacity: .4; }
          40%           { transform: translateY(-3px); opacity: 1; }
        }
        @keyframes gl-explainer-in {
          from { opacity: 0; transform: translateY(4px); }
          to   { opacity: 1; transform: translateY(0); }
        }

        /* ── Comemoração dentro do modal ─────────────────────────────────
           O disco e o logo dividem o MESMO box de 96px. O disco sai
           encolhendo enquanto o logo entra crescendo, no mesmo ponto — é o
           que faz a troca parecer uma transformação, não um piscar. */
        @keyframes gl-ok-pop   { 0% { transform: scale(.3); opacity: 0; } 60% { transform: scale(1.12); opacity: 1; } 100% { transform: scale(1); opacity: 1; } }
        @keyframes gl-ok-check { to { stroke-dashoffset: 0; } }
        @keyframes gl-ok-ring  { 0% { transform: scale(.6); opacity: .85; } 100% { transform: scale(1.85); opacity: 0; } }
        @keyframes gl-ok-out   { from { opacity: 1; transform: scale(1); } to { opacity: 0; transform: scale(.82); } }
        @keyframes gl-logo-in  { from { opacity: 0; transform: scale(.82); } to { opacity: 1; transform: scale(1); } }
        @keyframes gl-badge-in { 0% { transform: scale(0); opacity: 0; } 60% { transform: scale(1.25); opacity: 1; } 100% { transform: scale(1); opacity: 1; } }
        @keyframes gl-stagger-in { from { opacity: 0; transform: translateY(8px); } to { opacity: 1; transform: translateY(0); } }
      `}</style>
    </div>;
}
function glStagger(shown, delaySec) {
  if (shown === true && delaySec === 0) {
    return {
      animation: 'gl-stagger-in .38s cubic-bezier(.2,.8,.2,1) both'
    };
  }
  if (!shown) return {
    visibility: 'hidden'
  };
  return {
    animation: `gl-stagger-in .38s cubic-bezier(.2,.8,.2,1) ${delaySec}s both`
  };
}
function glDotStyle(delaySec) {
  return {
    width: 4,
    height: 4,
    borderRadius: 999,
    background: 'currentColor',
    display: 'inline-block',
    animation: 'gl-dot-bounce 1.1s ease-in-out infinite',
    animationDelay: `${delaySec}s`
  };
}
const glBulletStyle = {
  display: 'flex',
  alignItems: 'flex-start',
  gap: 12,
  textAlign: 'left'
};
const glBulletIconStyle = {
  flexShrink: 0,
  color: GL_AMBER,
  display: 'inline-grid',
  placeItems: 'center',
  marginTop: 1
};
const glBulletTextStyle = {
  display: 'flex',
  flexDirection: 'column',
  gap: 2,
  minWidth: 0,
  flex: 1
};
const glBulletTitleStyle = {
  fontSize: 14,
  color: 'var(--foreground)',
  fontWeight: 700,
  letterSpacing: '-0.005em',
  lineHeight: 1.35
};
const glBulletLabelStyle = {
  fontSize: 13.5,
  color: 'var(--muted-foreground)',
  lineHeight: 1.4,
  fontWeight: 500
};
Object.assign(window, {
  GeracaoLinkAssinaturaModal
});