const {
  useEffect: useEPC,
  useRef: useRPC
} = React;
function PropostaCriadaScreen({
  onContinue
}) {
  const canvasRef = useRPC(null);
  const wrapRef = useRPC(null);
  const rafRef = useRPC(null);
  const autoTimerRef = useRPC(null);
  useEPC(() => {
    const canvas = canvasRef.current;
    const wrap = wrapRef.current;
    if (!canvas || !wrap) return;
    const ctx = canvas.getContext('2d');
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const sizeCanvas = () => {
      const r = wrap.getBoundingClientRect();
      canvas.width = Math.floor(r.width * dpr);
      canvas.height = Math.floor(r.height * dpr);
      canvas.style.width = r.width + 'px';
      canvas.style.height = r.height + 'px';
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    sizeCanvas();
    const ro = new ResizeObserver(sizeCanvas);
    ro.observe(wrap);
    const primary = (getComputedStyle(document.documentElement).getPropertyValue('--tenant-primary') || '#0a3d91').trim();
    const palette = buildConfettiPalette(primary);
    const W = () => canvas.width / dpr;
    const H = () => canvas.height / dpr;
    const center = () => ({
      x: W() / 2,
      y: H() * 0.4
    });
    const pieces = [];
    const NUM = 90;
    const c0 = center();
    for (let i = 0; i < NUM; i++) {
      pieces.push(makePiece(c0.x, c0.y, palette));
    }
    const refillTimer = setTimeout(() => {
      const c1 = center();
      for (let i = 0; i < 36; i++) pieces.push(makePiece(c1.x, c1.y, palette, 0.7));
    }, 220);
    const startedAt = performance.now();
    const TOTAL = 3000;
    const tick = now => {
      const dt = 1 / 60;
      const elapsed = now - startedAt;
      ctx.clearRect(0, 0, W(), H());
      for (let i = pieces.length - 1; i >= 0; i--) {
        const p = pieces[i];
        p.vx *= 0.992;
        p.vy = p.vy + 380 * dt;
        p.x += p.vx * dt;
        p.y += p.vy * dt;
        p.rot += p.spin * dt;
        p.life += dt;
        const ageFrac = Math.min(elapsed / TOTAL, 1);
        const alpha = ageFrac < 0.8 ? 1 : 1 - (ageFrac - 0.8) / 0.2;
        if (p.y > H() + 24 || alpha <= 0) {
          pieces.splice(i, 1);
          continue;
        }
        drawPiece(ctx, p, alpha);
      }
      if (elapsed < TOTAL && pieces.length > 0) {
        rafRef.current = requestAnimationFrame(tick);
      } else {
        ctx.clearRect(0, 0, W(), H());
      }
    };
    rafRef.current = requestAnimationFrame(tick);
    return () => {
      clearTimeout(refillTimer);
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
      ro.disconnect();
    };
  }, []);
  useEPC(() => {
    autoTimerRef.current = setTimeout(() => {
      onContinue && onContinue();
    }, 3200);
    return () => {
      if (autoTimerRef.current) clearTimeout(autoTimerRef.current);
    };
  }, [onContinue]);
  return <div data-screen-label="11c Proposta criada" ref={wrapRef} style={{
    position: 'relative',
    height: '100%',
    background: 'var(--background)',
    display: 'flex',
    flexDirection: 'column',
    overflow: 'hidden'
  }}>
      {}
      <canvas ref={canvasRef} aria-hidden="true" style={{
      position: 'absolute',
      inset: 0,
      width: '100%',
      height: '100%',
      pointerEvents: 'none',
      zIndex: 2
    }} />

      {}
      <header style={{
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      padding: '12px 20px 8px',
      flexShrink: 0,
      position: 'relative',
      zIndex: 1
    }}>
        <MarcaLogo height={28} />
      </header>

      {}
      <div style={{
      flex: 1,
      minHeight: 0,
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      gap: 28,
      padding: '0 28px 32px',
      position: 'relative',
      zIndex: 1
    }}>
        {}
        <div style={{
        position: 'relative',
        width: 132,
        height: 132,
        display: 'grid',
        placeItems: 'center'
      }}>
          {}
          <span aria-hidden="true" style={{
          position: 'absolute',
          inset: -8,
          borderRadius: '50%',
          background: 'color-mix(in oklab, var(--tenant-primary), transparent 86%)',
          animation: 'pc-halo 1200ms cubic-bezier(.2,.8,.2,1) both'
        }} />
          {}
          <span aria-hidden="true" style={{
          position: 'absolute',
          inset: 12,
          borderRadius: '50%',
          background: 'color-mix(in oklab, var(--tenant-primary), transparent 78%)'
        }} />
          {}
          <span style={{
          position: 'relative',
          width: 92,
          height: 92,
          borderRadius: '50%',
          background: 'var(--tenant-primary)',
          color: 'var(--tenant-primary-foreground, #fff)',
          display: 'grid',
          placeItems: 'center',
          boxShadow: '0 12px 24px -10px color-mix(in oklab, var(--tenant-primary), transparent 30%)',
          animation: 'pc-pop 520ms cubic-bezier(.34,1.56,.64,1) both'
        }}>
            <svg width="44" height="44" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3.4" strokeLinecap="round" strokeLinejoin="round" style={{
            animation: 'pc-check 380ms cubic-bezier(.2,.8,.2,1) 220ms both'
          }}>
              <path d="M20 6 9 17l-5-5" />
            </svg>
          </span>
        </div>

        <div style={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        gap: 8,
        textAlign: 'center',
        animation: 'pc-text-in 500ms cubic-bezier(.2,.8,.2,1) 280ms both'
      }}>
          <h1 style={{
          margin: 0,
          fontSize: 28,
          fontWeight: 700,
          letterSpacing: '-0.02em',
          color: 'var(--foreground)',
          lineHeight: 1.15,
          textWrap: 'balance'
        }}>
            Sua proposta foi criada!
          </h1>
          <p style={{
          margin: 0,
          fontSize: 14.5,
          color: 'var(--muted-foreground)',
          lineHeight: 1.5,
          maxWidth: 280,
          textWrap: 'pretty'
        }}>
            Já enviamos para o banco parceiro. Em instantes você verá o status na sua lista de propostas.
          </p>
        </div>

        <button type="button" onClick={onContinue} style={{
        marginTop: 8,
        height: 52,
        padding: '0 22px',
        borderRadius: 999,
        border: 0,
        background: 'var(--tenant-button)',
        color: 'var(--tenant-button-foreground)',
        fontFamily: 'inherit',
        fontSize: 15,
        fontWeight: 600,
        cursor: 'pointer',
        minWidth: 220,
        display: 'inline-flex',
        alignItems: 'center',
        justifyContent: 'center',
        gap: 8,
        boxShadow: '0 8px 18px -8px color-mix(in oklab, var(--tenant-primary), transparent 40%)',
        animation: 'pc-text-in 500ms cubic-bezier(.2,.8,.2,1) 400ms both'
      }}>
          Ver minha proposta
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
            <line x1="5" y1="12" x2="19" y2="12" />
            <polyline points="12 5 19 12 12 19" />
          </svg>
        </button>
      </div>

      <style>{`
        @keyframes pc-pop {
          0%   { transform: scale(.4); opacity: 0; }
          60%  { transform: scale(1.12); opacity: 1; }
          100% { transform: scale(1); opacity: 1; }
        }
        @keyframes pc-halo {
          0%   { transform: scale(.5); opacity: 0; }
          60%  { transform: scale(1.05); opacity: 1; }
          100% { transform: scale(1); opacity: 0.7; }
        }
        @keyframes pc-check {
          0%   { stroke-dasharray: 0 40; opacity: 0; }
          100% { stroke-dasharray: 40 40; opacity: 1; }
        }
        @keyframes pc-text-in {
          0%   { opacity: 0; transform: translateY(8px); }
          100% { opacity: 1; transform: translateY(0); }
        }
      `}</style>
    </div>;
}
function makePiece(x, y, palette, scale = 1) {
  const angle = -Math.PI / 2 + (Math.random() - 0.5) * Math.PI * 0.9;
  const speed = (260 + Math.random() * 240) * scale;
  const shape = Math.random();
  return {
    x,
    y,
    vx: Math.cos(angle) * speed + (Math.random() - 0.5) * 90,
    vy: Math.sin(angle) * speed - Math.random() * 80,
    rot: Math.random() * Math.PI * 2,
    spin: (Math.random() - 0.5) * 12,
    size: (5 + Math.random() * 6) * scale,
    aspect: 0.4 + Math.random() * 0.8,
    color: palette[Math.floor(Math.random() * palette.length)],
    shape: shape < 0.55 ? 'rect' : shape < 0.8 ? 'circle' : 'ribbon',
    life: 0
  };
}
function drawPiece(ctx, p, alpha) {
  ctx.save();
  ctx.globalAlpha = Math.max(0, Math.min(1, alpha));
  ctx.translate(p.x, p.y);
  ctx.rotate(p.rot);
  ctx.fillStyle = p.color;
  if (p.shape === 'circle') {
    ctx.beginPath();
    ctx.arc(0, 0, p.size * 0.55, 0, Math.PI * 2);
    ctx.fill();
  } else if (p.shape === 'ribbon') {
    const w = p.size * 0.45,
      h = p.size * 1.6;
    ctx.fillRect(-w / 2, -h / 2, w, h);
  } else {
    const w = p.size,
      h = p.size * p.aspect;
    ctx.fillRect(-w / 2, -h / 2, w, h);
  }
  ctx.restore();
}
function buildConfettiPalette(primary) {
  const base = parseColor(primary) || {
    r: 10,
    g: 61,
    b: 145
  };
  return [rgbStr(base), rgbStr(mix(base, {
    r: 255,
    g: 255,
    b: 255
  }, 0.45)), rgbStr(mix(base, {
    r: 0,
    g: 0,
    b: 0
  }, 0.28)), rgbStr(mix(base, {
    r: 255,
    g: 255,
    b: 255
  }, 0.78))];
}
function parseColor(input) {
  const probe = document.createElement('span');
  probe.style.color = input;
  probe.style.display = 'none';
  document.body.appendChild(probe);
  const computed = getComputedStyle(probe).color;
  document.body.removeChild(probe);
  const m = computed.match(/rgba?\(([^)]+)\)/);
  if (!m) return null;
  const parts = m[1].split(',').map(s => parseFloat(s.trim()));
  return {
    r: parts[0],
    g: parts[1],
    b: parts[2]
  };
}
function mix(a, b, t) {
  return {
    r: Math.round(a.r * (1 - t) + b.r * t),
    g: Math.round(a.g * (1 - t) + b.g * t),
    b: Math.round(a.b * (1 - t) + b.b * t)
  };
}
function rgbStr(c) {
  return `rgb(${c.r}, ${c.g}, ${c.b})`;
}
Object.assign(window, {
  PropostaCriadaScreen
});