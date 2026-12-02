const {
  useEffect: useGIS
} = React;
const GARANTIA_ITEMS = [{
  pct: 'Até 35%',
  label: 'das verbas rescisórias',
  hint: 'Cobertura no valor integral da margem disponível limitado a 35% das verbas rescisórias.'
}, {
  pct: 'Até 50%',
  label: 'da multa rescisória do FGTS',
  hint: 'Paga pelo empregador em demissão sem justa causa.'
}, {
  pct: 'Até 10%',
  label: 'do saldo do FGTS',
  hint: 'Percentual do saldo da sua conta do FGTS.'
}];
function GarantiasInfoSheet({
  open,
  onClose
}) {
  useGIS(() => {
    if (!open) return;
    const onKey = e => {
      if (e.key === 'Escape') onClose && onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose]);
  if (!open) return null;
  return <div role="dialog" aria-modal="true" aria-label="O que são as garantias desta oferta" onClick={onClose} style={{
    position: 'absolute',
    inset: 0,
    zIndex: 40,
    background: 'rgba(10, 19, 32, 0.42)',
    animation: 'gis-overlay-in .18s ease-out',
    display: 'flex',
    flexDirection: 'column',
    justifyContent: 'flex-end'
  }}>
      <div onClick={e => e.stopPropagation()} style={{
      background: 'var(--background)',
      borderTopLeftRadius: 24,
      borderTopRightRadius: 24,
      display: 'flex',
      flexDirection: 'column',
      maxHeight: '92%',
      boxShadow: '0 -8px 24px -8px rgb(10 19 32 / 0.18)',
      animation: 'gis-sheet-in .26s cubic-bezier(.32,.72,0,1)',
      overflow: 'hidden'
    }}>
        {}
        <div style={{
        padding: '10px 0 2px',
        display: 'flex',
        justifyContent: 'center',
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
        flex: 1,
        minHeight: 0,
        overflowY: 'auto',
        overflowX: 'hidden',
        padding: '8px 22px 4px',
        display: 'flex',
        flexDirection: 'column',
        gap: 13
      }}>
          {}
          <div style={{
          display: 'flex',
          flexDirection: 'column',
          gap: 10,
          flexShrink: 0
        }}>
            <div style={{
            width: 40,
            height: 40,
            borderRadius: 11,
            background: 'color-mix(in oklab, var(--tenant-primary) 12%, var(--background))',
            color: 'var(--tenant-primary)',
            display: 'grid',
            placeItems: 'center',
            flexShrink: 0
          }}>
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67 0C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1Z" />
              </svg>
            </div>
            <h2 style={{
            margin: 0,
            fontSize: 20,
            fontWeight: 700,
            letterSpacing: '-0.02em',
            color: 'var(--foreground)',
            lineHeight: 1.2,
            textWrap: 'pretty'
          }}>
              O que são as garantias?
            </h2>
          </div>

          {}
          <p style={{
          margin: 0,
          fontSize: 13.5,
          color: 'var(--muted-foreground)',
          lineHeight: 1.5,
          flexShrink: 0
        }}>
            Ao usar suas garantias trabalhistas, você consegue uma taxa menor. Em caso
            de desligamento, os itens abaixo ficam reservados para abater o saldo devedor:
          </p>

          {}
          <div style={{
          display: 'flex',
          flexDirection: 'column',
          border: '1px solid var(--border)',
          borderRadius: 16,
          overflow: 'hidden',
          flexShrink: 0
        }}>
            {GARANTIA_ITEMS.map((it, i) => <div key={i} style={{
            display: 'flex',
            gap: 12,
            alignItems: 'flex-start',
            padding: '11px 14px',
            borderTop: i === 0 ? 0 : '1px solid var(--border)'
          }}>
                <div style={{
              flexShrink: 0,
              marginTop: 2,
              minWidth: 58,
              textAlign: 'center',
              padding: '4px 8px',
              borderRadius: 8,
              background: 'var(--muted)',
              fontSize: 12,
              fontWeight: 700,
              color: 'var(--foreground)',
              fontVariantNumeric: 'tabular-nums',
              letterSpacing: '-0.01em'
            }}>
                  {it.pct}
                </div>
                <div style={{
              flex: 1,
              minWidth: 0,
              display: 'flex',
              flexDirection: 'column',
              gap: 2
            }}>
                  <div style={{
                fontSize: 14,
                color: 'var(--foreground)',
                lineHeight: 1.35,
                fontWeight: 600
              }}>
                    {it.label}
                  </div>
                  <div style={{
                fontSize: 12,
                color: 'var(--muted-foreground)',
                lineHeight: 1.4
              }}>
                    {it.hint}
                  </div>
                </div>
              </div>)}
          </div>

          <p style={{
          margin: 0,
          fontSize: 12,
          color: 'var(--muted-foreground)',
          lineHeight: 1.45,
          flexShrink: 0
        }}>
            Só são usados em caso de desligamento. Com o contrato em dia, continuam seus.
          </p>
        </div>

        {}
        <div style={{
        flexShrink: 0,
        padding: '12px 22px 20px',
        background: 'var(--background)'
      }}>
          <button type="button" onClick={onClose} style={{
          width: '100%',
          height: 52,
          borderRadius: 999,
          border: 0,
          background: 'var(--tenant-button)',
          color: 'var(--tenant-button-foreground)',
          fontFamily: 'inherit',
          fontWeight: 600,
          fontSize: 15,
          cursor: 'pointer'
        }}>
            Entendi
          </button>
        </div>
      </div>
      <style>{`
        @keyframes gis-overlay-in { from { opacity: 0; } to { opacity: 1; } }
        @keyframes gis-sheet-in { from { transform: translateY(100%); } to { transform: translateY(0); } }
      `}</style>
    </div>;
}
window.GarantiasInfoSheet = GarantiasInfoSheet;
window.GARANTIA_ITEMS = GARANTIA_ITEMS;