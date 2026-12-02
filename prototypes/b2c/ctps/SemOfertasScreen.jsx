const SEM_OFERTA_EMPRESTIMO = {
  titulo: 'Não encontramos um empréstimo para você no momento',
  sub: 'Analisamos seus dados com os bancos e, por enquanto, nenhum tem crédito disponível para você.'
};
const SEM_OFERTA_PONTE = 'Preparamos algo para você';
function SemOfertasScreen({
  crossSell = null,
  variante = 'producao',
  ponte = null,
  entrada = 'ctps'
} = {}) {
  const viaLink = entrada === 'link';
  const compacta = variante === 'compacta' && !!crossSell;
  const blocoCrossSell = crossSell ? <div style={{
    width: '100%',
    textAlign: 'left'
  }}>
      {compacta && ponte ? <div style={{
      display: 'flex',
      alignItems: 'center',
      gap: 10,
      margin: '4px 0 10px'
    }}>
          <span style={{
        fontSize: 13,
        fontWeight: 600,
        letterSpacing: '-0.005em',
        color: 'var(--muted-foreground)',
        whiteSpace: 'nowrap'
      }}>
            {ponte}
          </span>
          <span aria-hidden="true" style={{
        flex: 1,
        height: 1,
        background: 'var(--border)'
      }} />
        </div> : null}
      {crossSell}
    </div> : null;
  return <div data-screen-label="Sem ofertas" style={{
    height: '100%',
    display: 'flex',
    flexDirection: 'column',
    background: 'var(--background)',
    position: 'relative',
    overflowY: 'auto'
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

      {}
      <header style={{
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      padding: '12px 20px 8px',
      position: 'relative',
      flexShrink: 0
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
        cursor: 'pointer',
        display: 'grid',
        placeItems: 'center',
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
      flex: '1 0 auto',
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: compacta ? 'flex-start' : 'center',
      gap: compacta ? 16 : 24,
      padding: compacta ? '0 24px 24px' : 24,
      textAlign: 'center'
    }}>
        <img alt="" src="./assets/no-offers.png" style={{
        width: '100%',
        maxWidth: compacta ? 208 : 260,
        display: 'block',
        marginBottom: compacta ? -12 : 0
      }} />

        <div style={{
        display: 'flex',
        flexDirection: 'column',
        gap: 8
      }}>
          <h1 style={{
          margin: 0,
          fontSize: compacta ? 22 : 24,
          fontWeight: 600,
          lineHeight: 1.2,
          letterSpacing: '-0.02em',
          color: 'var(--foreground)',
          textWrap: 'pretty'
        }}>
            {compacta ? SEM_OFERTA_EMPRESTIMO.titulo : 'Você não tem oferta disponível'}
          </h1>
          <p style={{
          margin: 0,
          fontSize: 14,
          lineHeight: 1.5,
          color: 'var(--muted-foreground)',
          textWrap: 'pretty'
        }}>
            {compacta ? SEM_OFERTA_EMPRESTIMO.sub : viaLink ? 'Verificamos seus dados e não há oferta disponível para você no momento.' : 'No app da CTPS você viu uma pré-oferta. Com seus dados completos, verificamos que não há oferta disponível para você no momento.'}
          </p>
        </div>

        {}
        {compacta ? null : <div style={{
        width: '100%',
        display: 'flex',
        flexDirection: 'column',
        gap: 12
      }}>
          <div style={{
          display: 'flex',
          gap: 12,
          padding: 12,
          borderRadius: 8,
          textAlign: 'left',
          border: '1px solid #a7f3d0',
          background: '#ecfdf5'
        }}>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#047857" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{
            marginTop: 2,
            flexShrink: 0
          }}>
              <circle cx="12" cy="12" r="10" />
              <path d="m9 12 2 2 4-4" />
            </svg>
            <p style={{
            margin: 0,
            fontSize: 14,
            lineHeight: 1.45,
            color: '#064e3b'
          }}>
              Fique tranquilo,{' '}
              <span style={{
              fontWeight: 500
            }}>você não contratou nada.</span>
            </p>
          </div>

          {viaLink ? null : <div style={{
          display: 'flex',
          gap: 12,
          padding: 12,
          borderRadius: 8,
          textAlign: 'left',
          border: '1px solid #bfdbfe',
          background: '#eff6ff'
        }}>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#1d4ed8" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{
            marginTop: 2,
            flexShrink: 0
          }}>
              <circle cx="12" cy="12" r="10" />
              <polyline points="12 6 12 12 16 14" />
            </svg>
            <p style={{
            margin: 0,
            fontSize: 14,
            lineHeight: 1.45,
            color: '#1e3a8a'
          }}>
              A pré-oferta deixará de aparecer na CTPS em até 10 dias.
            </p>
          </div>}
        </div>}

        {}
        {compacta ? null : <p style={{
        margin: 0,
        fontSize: 12,
        color: 'var(--muted-foreground)'
      }}>
          Você pode fechar esta aba.
        </p>}

        {blocoCrossSell}
      </div>
    </div>;
}