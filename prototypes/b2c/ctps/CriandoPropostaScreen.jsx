const {
  useState: useCPL,
  useEffect: useECPL,
  useRef: useRCPL
} = React;
const CP_STEPS = [{
  active: 'Gerando sua proposta...',
  done: 'Proposta gerada',
  duration: 2200
}, {
  active: 'Enviando ao banco parceiro...',
  done: 'Enviada ao banco',
  duration: 2600
}, {
  active: 'Confirmando os dados...',
  done: 'Dados confirmados',
  duration: 2200
}];
const CP_FINAL_HOLD = 320;
function CriandoPropostaScreen({
  onComplete
}) {
  const [currentStage, setCurrentStage] = useCPL(0);
  const [showFinal, setShowFinal] = useCPL(false);
  const liveRef = useRCPL(null);
  useECPL(() => {
    let cancelled = false;
    const timeouts = [];
    let elapsed = 0;
    CP_STEPS.forEach((s, i) => {
      elapsed += s.duration;
      const t = setTimeout(() => {
        if (!cancelled) setCurrentStage(i + 1);
      }, elapsed);
      timeouts.push(t);
    });
    const showFinalT = setTimeout(() => {
      if (!cancelled) setShowFinal(true);
    }, elapsed);
    timeouts.push(showFinalT);
    const finalT = setTimeout(() => {
      if (!cancelled) onComplete && onComplete();
    }, elapsed + CP_FINAL_HOLD);
    timeouts.push(finalT);
    return () => {
      cancelled = true;
      timeouts.forEach(clearTimeout);
    };
  }, [onComplete]);
  useECPL(() => {
    if (!liveRef.current) return;
    if (showFinal) {
      liveRef.current.textContent = 'Pronto!';
      return;
    }
    const i = Math.min(currentStage, CP_STEPS.length - 1);
    const step = CP_STEPS[i];
    const allDone = currentStage >= CP_STEPS.length;
    liveRef.current.textContent = allDone ? step.done : step.active;
  }, [currentStage, showFinal]);
  const totalSteps = CP_STEPS.length;
  const completed = currentStage;
  const overallPct = completed / totalSteps * 100;
  return <div data-screen-label="11b Criando proposta" style={{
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

      <div style={{
      flex: 1,
      minHeight: 0,
      overflowY: 'auto',
      overflowX: 'hidden',
      display: 'flex',
      flexDirection: 'column'
    }}>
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

        <div style={{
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
        </div>

        <div style={{
        flex: 1,
        display: 'flex',
        flexDirection: 'column',
        padding: '8px 28px 0',
        gap: 22,
        minHeight: 0
      }}>
          {CP_STEPS.map((s, i) => {
          if (i > currentStage) return null;
          const isRunning = i === currentStage;
          const isDone = i < currentStage;
          return <window.StepRow key={i} step={s} isRunning={isRunning} isDone={isDone} />;
        })}
          {showFinal && <window.FinalRow label="Proposta criada!" />}
        </div>
      </div>
    </div>;
}
Object.assign(window, {
  CriandoPropostaScreen
});