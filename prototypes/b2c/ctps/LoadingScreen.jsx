const {
  useState: useSL,
  useEffect: useEL,
  useRef: useRL
} = React;
const LOAD_STEPS_V3 = [{
  active: 'Validando seus dados...',
  done: 'Dados validados',
  weight: 0.31
}, {
  active: 'Analisando seu perfil...',
  done: 'Tudo certo com seu perfil!',
  weight: 0.36
}, {
  active: 'Consultando vínculo CLT...',
  done: 'Vínculo CLT consultado',
  weight: 0.33
}];
const DEFAULT_STEPS_DURATION = 3600;
const FINAL_HOLD = 400;
const BUSCA_BANKS = [{
  id: 'parana',
  name: 'Paraná Banco',
  logo: 'assets/banco-parana.svg'
}, {
  id: 'bradesco',
  name: 'Bradesco',
  logo: 'assets/banco-bradesco.png'
}, {
  id: 'c6',
  name: 'C6 Bank',
  logo: 'assets/banco-c6.png'
}, {
  id: 'bmg',
  name: 'BMG',
  logo: 'assets/banco-bmg.png'
}, {
  id: 'daycoval',
  name: 'Daycoval',
  logo: 'assets/banco-daycoval.png'
}, {
  id: 'facta',
  name: 'Facta',
  logo: 'assets/banco-facta.png'
}];
function LoadingScreen({
  onComplete,
  variant = 'v1',
  searchDurationMs = 5000,
  stepsDurationMs = DEFAULT_STEPS_DURATION,
  steps,
  finalLabel = 'Pronto!'
}) {
  const LOAD_STEPS = steps || LOAD_STEPS_V3;
  const [currentStage, setCurrentStage] = useSL(0);
  const [showFinal, setShowFinal] = useSL(false);
  const [busca, setBusca] = useSL(false);
  const liveRef = useRL(null);
  useEL(() => {
    let cancelled = false;
    const timeouts = [];
    let elapsed = 0;
    const total = Math.max(600, stepsDurationMs);
    LOAD_STEPS.forEach((s, i) => {
      elapsed += total * s.weight;
      const t = setTimeout(() => {
        if (!cancelled) setCurrentStage(i + 1);
      }, elapsed);
      timeouts.push(t);
    });
    if (variant === 'v2') {
      const buscaT = setTimeout(() => {
        if (!cancelled) setBusca(true);
      }, elapsed);
      timeouts.push(buscaT);
    } else {
      const showFinalT = setTimeout(() => {
        if (!cancelled) setShowFinal(true);
      }, elapsed);
      timeouts.push(showFinalT);
      const finalT = setTimeout(() => {
        if (!cancelled) onComplete && onComplete();
      }, elapsed + FINAL_HOLD);
      timeouts.push(finalT);
    }
    return () => {
      cancelled = true;
      timeouts.forEach(clearTimeout);
    };
  }, [onComplete, variant, stepsDurationMs, LOAD_STEPS]);
  useEL(() => {
    if (!liveRef.current) return;
    if (busca) {
      liveRef.current.textContent = 'Buscando as melhores ofertas entre bancos parceiros';
      return;
    }
    if (showFinal) {
      liveRef.current.textContent = finalLabel;
      return;
    }
    const i = Math.min(currentStage, LOAD_STEPS.length - 1);
    const step = LOAD_STEPS[i];
    const allDone = currentStage >= LOAD_STEPS.length;
    liveRef.current.textContent = allDone ? step.done : step.active;
  }, [currentStage, showFinal, busca]);
  const totalSteps = LOAD_STEPS.length;
  const completed = currentStage;
  const overallPct = completed / totalSteps * 100;
  return <div data-screen-label="02 Loading" style={{
    height: '100%',
    display: 'flex',
    flexDirection: 'column',
    background: 'var(--background)',
    position: 'relative'
  }}>
      {}
      <div aria-hidden="true" style={{
      position: 'absolute',
      left: 0,
      right: 0,
      top: -54,
      height: 54,
      background: 'var(--background)',
      pointerEvents: 'none'
    }} />
      <div ref={liveRef} aria-live="polite" aria-atomic="true" style={{
      position: 'absolute',
      width: 1,
      height: 1,
      padding: 0,
      margin: -1,
      overflow: 'hidden',
      clip: 'rect(0,0,0,0)',
      whiteSpace: 'nowrap',
      border: 0
    }} />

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
        padding: '12px 20px 8px',
        position: 'relative'
      }}>
        <MarcaLogo height={28} />
        <button aria-label="Ajuda" onClick={(window.useFAQ ? window.useFAQ() : {
          openFaq: () => {}
        }).openFaq} style={{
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
      {!busca && <div style={{
        padding: '12px 28px 28px',
        flexShrink: 0
      }}>
        <div style={{
          height: 8,
          borderRadius: 999,
          background: 'var(--border)',
          overflow: 'hidden',
          position: 'relative'
        }}>
          <div style={{
            position: 'absolute',
            inset: 0,
            width: `${overallPct}%`,
            background: 'var(--tenant-primary)',
            borderRadius: 999,
            transition: 'width 520ms cubic-bezier(.2,.8,.2,1)'
          }} />
        </div>
      </div>}

      {}
      {busca ? <BuscaOfertasPhase durationMs={searchDurationMs} onComplete={onComplete} /> : <div style={{
        flex: 1,
        display: 'flex',
        flexDirection: 'column',
        padding: '8px 28px 0',
        gap: 22,
        minHeight: 0
      }}>
        {LOAD_STEPS.map((s, i) => {
          if (i > currentStage) return null;
          const isRunning = i === currentStage;
          const isDone = i < currentStage;
          if (isDone && !s.done) return null;
          return <StepRow key={i} step={s} isRunning={isRunning} isDone={isDone} />;
        })}
        {showFinal && <FinalRow label={finalLabel} />}
      </div>}
      </div>

      <style>{`
        @keyframes ls-row-in {
          0%   { opacity: 0; transform: translateX(48px); }
          100% { opacity: 1; transform: translateX(0); }
        }
        @keyframes ls-text-in {
          0%   { opacity: 0; transform: translateX(28px); }
          100% { opacity: 1; transform: translateX(0); }
        }
        @keyframes ls-pop {
          0%   { transform: scale(.4); opacity: 0; }
          60%  { transform: scale(1.15); opacity: 1; }
          100% { transform: scale(1); opacity: 1; }
        }
        @keyframes lc-spin { to { transform: rotate(360deg); } }
        @keyframes bo-fade-in {
          0%   { opacity: 0; transform: translateY(14px); }
          100% { opacity: 1; transform: translateY(0); }
        }
        @keyframes bo-card-in {
          0%   { opacity: 0; transform: translateX(56px) scale(.92); }
          100% { opacity: 1; transform: translateX(0) scale(1); }
        }
        @keyframes bo-pop {
          0%   { transform: scale(.4); opacity: 0; }
          60%  { transform: scale(1.18); opacity: 1; }
          100% { transform: scale(1); opacity: 1; }
        }
      `}</style>
    </div>;
}
function StepRow({
  step,
  isRunning,
  isDone
}) {
  return <div style={{
    display: 'flex',
    alignItems: 'center',
    gap: 14,
    animation: '560ms cubic-bezier(.2,.8,.2,1) ls-row-in both',
    opacity: isDone ? 0.42 : 1,
    transition: 'opacity .35s ease'
  }}>
      <span style={{
      flexShrink: 0,
      width: isRunning ? 32 : 26,
      height: isRunning ? 32 : 26,
      borderRadius: 999,
      display: 'grid',
      placeItems: 'center',
      transition: 'width .25s ease, height .25s ease'
    }}>
        {isDone ? <span style={{
        width: '100%',
        height: '100%',
        borderRadius: 999,
        background: 'var(--tenant-primary)',
        color: 'var(--tenant-primary-foreground)',
        display: 'grid',
        placeItems: 'center',
        animation: '380ms cubic-bezier(.34,1.56,.64,1) ls-pop both'
      }}>
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3.4" strokeLinecap="round" strokeLinejoin="round">
              <path d="M20 6 9 17l-5-5" />
            </svg>
          </span> : <span style={{
        position: 'relative',
        width: '100%',
        height: '100%'
      }}>
            <svg viewBox="0 0 32 32" width="100%" height="100%" style={{
          animation: 'lc-spin 0.9s linear infinite'
        }}>
              <circle cx="16" cy="16" r="13" fill="none" stroke="var(--border)" strokeWidth="2.4" />
              <circle cx="16" cy="16" r="13" fill="none" stroke="var(--tenant-primary)" strokeWidth="2.4" strokeLinecap="round" strokeDasharray="30 200" />
            </svg>
          </span>}
      </span>
      <span style={{
      position: 'relative',
      flex: 1,
      minHeight: isRunning ? 38 : 26,
      overflow: 'hidden'
    }}>
        <span key={isDone ? 'done' : 'active'} style={{
        display: 'inline-block',
        fontSize: isRunning ? 28 : 20,
        fontWeight: isRunning ? 700 : 500,
        letterSpacing: '-0.02em',
        lineHeight: 1.18,
        color: isDone ? 'var(--muted-foreground)' : 'var(--foreground)',
        textWrap: 'pretty',
        transition: 'font-size .25s ease, font-weight .25s ease, color .35s ease',
        animation: '500ms cubic-bezier(.2,.8,.2,1) ls-text-in both'
      }}>
          {isDone ? step.done : step.active}
        </span>
      </span>
    </div>;
}
function FinalRow({
  label = 'Pronto!'
}) {
  return <div style={{
    display: 'flex',
    alignItems: 'center',
    gap: 14,
    animation: '560ms cubic-bezier(.2,.8,.2,1) ls-row-in both'
  }}>
      <span style={{
      flexShrink: 0,
      width: 32,
      height: 32,
      borderRadius: 999,
      display: 'grid',
      placeItems: 'center'
    }}>
        <span style={{
        width: '100%',
        height: '100%',
        borderRadius: 999,
        background: 'var(--tenant-primary)',
        color: 'var(--tenant-primary-foreground)',
        display: 'grid',
        placeItems: 'center',
        animation: '380ms cubic-bezier(.34,1.56,.64,1) ls-pop both'
      }}>
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3.4" strokeLinecap="round" strokeLinejoin="round">
            <path d="M20 6 9 17l-5-5" />
          </svg>
        </span>
      </span>
      <span style={{
      position: 'relative',
      flex: 1,
      minHeight: 38,
      overflow: 'hidden'
    }}>
        <span style={{
        display: 'inline-block',
        fontSize: 28,
        fontWeight: 700,
        letterSpacing: '-0.02em',
        lineHeight: 1.18,
        color: 'var(--foreground)',
        textWrap: 'pretty',
        animation: '500ms cubic-bezier(.2,.8,.2,1) ls-text-in both'
      }}>
          {label}
        </span>
      </span>
    </div>;
}
function BuscaOfertasPhase({
  durationMs = 9000,
  onComplete
}) {
  const banksRef = useRL(null);
  if (!banksRef.current) {
    banksRef.current = [...BUSCA_BANKS].sort(() => Math.random() - 0.5);
  }
  const banks = banksRef.current;
  const n = banks.length;
  const per = Math.max(1000, Math.floor(durationMs / n));
  const [idx, setIdx] = useSL(0);
  const [scanned, setScanned] = useSL(false);
  useEL(() => {
    let cancelled = false;
    const timeouts = [];
    banks.forEach((b, i) => {
      const base = i * per;
      timeouts.push(setTimeout(() => {
        if (!cancelled) {
          setIdx(i);
          setScanned(false);
        }
      }, base));
      timeouts.push(setTimeout(() => {
        if (!cancelled) setScanned(true);
      }, base + per * 0.65));
    });
    timeouts.push(setTimeout(() => {
      if (!cancelled) onComplete && onComplete();
    }, n * per));
    return () => {
      cancelled = true;
      timeouts.forEach(clearTimeout);
    };
  }, [onComplete]);
  const current = banks[Math.min(idx, n - 1)];
  const isLast = idx === n - 1;
  return <div style={{
    flex: 1,
    minHeight: 0,
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 36,
    padding: '4px 28px 48px',
    animation: 'bo-fade-in .4s ease-out'
  }}>
      {}
      <div style={{
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      textAlign: 'center',
      gap: 0
    }}>
        <span style={{
        width: 72,
        height: 72,
        borderRadius: '50%',
        display: 'grid',
        placeItems: 'center',
        background: 'color-mix(in oklab, var(--tenant-primary), transparent 88%)',
        color: 'var(--tenant-primary)',
        marginBottom: 18
      }}>
          <svg width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <circle cx="11" cy="11" r="8"></circle>
            <line x1="21" y1="21" x2="16.65" y2="16.65"></line>
          </svg>
        </span>
        <h2 style={{
        margin: 0,
        fontSize: 24,
        fontWeight: 700,
        letterSpacing: '-0.02em',
        lineHeight: 1.2,
        color: 'var(--foreground)',
        textWrap: 'pretty'
      }}>
          Não encontramos uma proposta com seu valor…
        </h2>
        <p style={{
        margin: '10px 0 0',
        fontSize: 14.5,
        color: 'var(--muted-foreground)',
        lineHeight: 1.5,
        textWrap: 'pretty',
        maxWidth: 300
      }}>
          Fique tranquilo, já estamos buscando outra solução para você.
        </p>
      </div>

      {}
      <div style={{
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center'
    }}>
        <div key={current.id} style={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        animation: 'bo-card-in .34s cubic-bezier(.2,.8,.2,1) both'
      }}>
          <div style={{
          position: 'relative',
          width: 96,
          height: 96,
          borderRadius: '50%',
          background: '#fff',
          border: '1px solid var(--border)',
          display: 'grid',
          placeItems: 'center',
          boxShadow: '0 8px 24px -10px rgb(10 19 32 / 0.18)'
        }}>
            <img src={window.resolveAsset ? window.resolveAsset(current.logo) : current.logo} alt="" style={{
            width: '62%',
            height: '62%',
            objectFit: 'contain'
          }} />
            {}
            <svg viewBox="0 0 104 104" style={{
            position: 'absolute',
            inset: -4,
            width: 104,
            height: 104,
            animation: 'lc-spin 1.2s linear infinite'
          }}>
              <circle cx="52" cy="52" r="50" fill="none" stroke="var(--tenant-primary)" strokeWidth="3" strokeLinecap="round" strokeDasharray="70 400" />
            </svg>
          </div>
        </div>
      </div>
    </div>;
}
Object.assign(window, {
  LoadingScreen,
  StepRow,
  FinalRow,
  BuscaOfertasPhase
});