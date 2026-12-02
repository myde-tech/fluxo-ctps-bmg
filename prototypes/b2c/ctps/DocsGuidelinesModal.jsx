function DocsGuidelinesModal({
  open,
  onClose,
  onContinue
}) {
  if (!open) return null;
  const rgSrc = window.resolveAsset ? window.resolveAsset('assets/doc-rg.png') : 'assets/doc-rg.png';
  const cnhSrc = window.resolveAsset ? window.resolveAsset('assets/doc-cnh.png') : 'assets/doc-cnh.png';
  return <div role="dialog" aria-modal="true" aria-labelledby="dg-title" style={{
    position: 'absolute',
    inset: 0,
    zIndex: 60,
    background: 'var(--background)',
    display: 'flex',
    flexDirection: 'column',
    animation: 'dg-modal-in .26s ease-out'
  }}>
      {}
      <div style={{
      padding: '10px 0 4px',
      display: 'flex',
      justifyContent: 'center',
      flexShrink: 0
    }}>
        <div style={{
        width: 44,
        height: 5,
        borderRadius: 999,
        background: 'var(--border)'
      }} />
      </div>

      <div style={{
      flex: 1,
      minHeight: 0,
      display: 'flex',
      flexDirection: 'column',
      padding: '0 24px 20px'
    }}>
        {}
        <div style={{
        flex: '0 0 auto',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '24px 0 28px'
      }}>
          <div style={{
          position: 'relative',
          width: '100%',
          maxWidth: 280,
          height: 180
        }}>
            <img src={rgSrc} alt="Documento de identidade RG" style={{
            position: 'absolute',
            top: 0,
            left: 2,
            width: '72%',
            transform: 'rotate(-6deg)',
            filter: 'drop-shadow(0 14px 22px rgba(10,19,32,.10))',
            animation: 'dg-rg-in .65s cubic-bezier(.22,.8,.24,1) both',
            animationDelay: '.08s'
          }} />
            <img src={cnhSrc} alt="Carteira Nacional de Habilitação" style={{
            position: 'absolute',
            bottom: 0,
            right: 2,
            width: '72%',
            transform: 'rotate(5deg)',
            filter: 'drop-shadow(0 16px 26px rgba(10,19,32,.12))',
            animation: 'dg-cnh-in .65s cubic-bezier(.22,.8,.24,1) both',
            animationDelay: '.22s'
          }} />
          </div>
        </div>

        {}
        <h2 id="dg-title" style={{
        margin: 0,
        marginBottom: 14,
        fontSize: 18,
        fontWeight: 700,
        letterSpacing: '-0.015em',
        color: 'var(--foreground)',
        textAlign: 'center',
        textWrap: 'balance',
        lineHeight: 1.3
      }}>
          Orientações para envio<br />de documentos
        </h2>

        {}
        <div style={{
        display: 'flex',
        alignItems: 'flex-start',
        gap: 10,
        padding: '12px 14px',
        borderRadius: 12,
        background: 'var(--muted)',
        border: '1px solid var(--border)',
        marginBottom: 18,
        animation: 'dg-row-in .45s ease-out both',
        animationDelay: '.3s'
      }}>
          <span style={{
          flexShrink: 0,
          width: 28,
          height: 28,
          borderRadius: 8,
          background: 'var(--info-bg)',
          color: 'var(--info-fg)',
          display: 'grid',
          placeItems: 'center'
        }}>
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <circle cx="12" cy="12" r="10" />
              <path d="M12 16v-4" />
              <path d="M12 8h.01" />
            </svg>
          </span>
          <div style={{
          flex: 1,
          minWidth: 0
        }}>
            <div style={{
            fontSize: 12.5,
            fontWeight: 600,
            color: 'var(--foreground)',
            letterSpacing: '-0.005em',
            marginBottom: 2
          }}>
              O que é assinar?
            </div>
            <div style={{
            fontSize: 12,
            color: 'var(--muted-foreground)',
            lineHeight: 1.45,
            textWrap: 'pretty'
          }}>
              Você vai tirar uma foto do seu documento e uma selfie. Etapa obrigatória pela Dataprev.
            </div>
          </div>
        </div>

        {}
        <ul style={{
        listStyle: 'none',
        margin: 0,
        padding: '0 4px',
        display: 'flex',
        flexDirection: 'column',
        gap: 18,
        flex: 1,
        minHeight: 0
      }}>
          <DGRow delay={0.38} icon={<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                <rect x="3" y="5" width="18" height="14" rx="2" />
                <circle cx="9" cy="12" r="2.2" />
                <path d="M14 10h4" />
                <path d="M14 14h3" />
              </svg>} text="São aceitos apenas RG e CNH físicos." />
          <DGRow delay={0.48} icon={<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                <path d="M14.5 4h-5L7.5 6.5h-2A2.5 2.5 0 0 0 3 9v9a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V9a2.5 2.5 0 0 0-2.5-2.5h-2L14.5 4z" />
                <circle cx="12" cy="13" r="3.6" />
              </svg>} text="Se possível, retire o documento do plástico para tirar as fotos." />
        </ul>

        {}
        <div style={{
        paddingTop: 20
      }}>
          <button type="button" onClick={onContinue} style={{
          width: '100%',
          height: 56,
          borderRadius: 12,
          border: 0,
          background: 'var(--tenant-button)',
          color: 'var(--tenant-button-foreground)',
          fontFamily: 'inherit',
          fontWeight: 700,
          fontSize: 15,
          letterSpacing: '-0.005em',
          cursor: 'pointer',
          transition: 'transform .12s ease'
        }} onMouseDown={e => {
          e.currentTarget.style.transform = 'scale(0.985)';
        }} onMouseUp={e => {
          e.currentTarget.style.transform = 'scale(1)';
        }} onMouseLeave={e => {
          e.currentTarget.style.transform = 'scale(1)';
        }}>
            Entendi, continuar
          </button>
        </div>
      </div>

      <style>{`
        @keyframes dg-modal-in {
          from { opacity: 0; transform: translateY(8px); }
          to   { opacity: 1; transform: translateY(0); }
        }
        @keyframes dg-rg-in {
          from { opacity: 0; transform: rotate(-6deg) translate(-10px, 12px) scale(.94); }
          to   { opacity: 1; transform: rotate(-6deg) translate(0, 0) scale(1); }
        }
        @keyframes dg-cnh-in {
          from { opacity: 0; transform: rotate(5deg) translate(12px, 14px) scale(.94); }
          to   { opacity: 1; transform: rotate(5deg) translate(0, 0) scale(1); }
        }
        @keyframes dg-row-in {
          from { opacity: 0; transform: translateY(4px); }
          to   { opacity: 1; transform: translateY(0); }
        }
      `}</style>
    </div>;
}
function DGRow({
  icon,
  text,
  delay = 0
}) {
  return <li style={{
    display: 'flex',
    alignItems: 'center',
    gap: 12,
    animation: 'dg-row-in .45s ease-out both',
    animationDelay: `${delay}s`
  }}>
      <span style={{
      flexShrink: 0,
      width: 32,
      height: 32,
      borderRadius: 8,
      background: 'var(--info-bg)',
      color: 'var(--info-fg)',
      display: 'grid',
      placeItems: 'center'
    }}>
        {icon}
      </span>
      <span style={{
      fontSize: 13.5,
      lineHeight: 1.45,
      color: 'var(--foreground)',
      textWrap: 'pretty'
    }}>{text}</span>
    </li>;
}
Object.assign(window, {
  DocsGuidelinesModal
});