const {
  useState: useStateTR
} = React;
function formatPhone(raw) {
  const d = raw.replace(/\D/g, '').slice(0, 11);
  if (d.length === 0) return '';
  if (d.length <= 2) return `(${d}`;
  if (d.length <= 7) return `(${d.slice(0, 2)}) ${d.slice(2)}`;
  return `(${d.slice(0, 2)}) ${d.slice(2, 7)}-${d.slice(7)}`;
}
function formatCpf(raw) {
  const d = raw.replace(/\D/g, '').slice(0, 11);
  if (d.length === 0) return '';
  if (d.length <= 3) return d;
  if (d.length <= 6) return `${d.slice(0, 3)}.${d.slice(3)}`;
  if (d.length <= 9) return `${d.slice(0, 3)}.${d.slice(3, 6)}.${d.slice(6)}`;
  return `${d.slice(0, 3)}.${d.slice(3, 6)}.${d.slice(6, 9)}-${d.slice(9)}`;
}
function UnderlineField({
  label,
  value,
  onChange,
  placeholder,
  inputMode = 'text',
  type = 'text',
  error,
  hint,
  onFocus,
  onBlur,
  readOnly,
  autoFocus = false,
  active
}) {
  const [focused, setFocused] = useStateTR(false);
  const isActive = active !== undefined ? active : focused;
  const filled = !!value;
  const floated = isActive || filled;
  React.useEffect(() => {
    if (autoFocus) {
      const t = setTimeout(() => {
        setFocused(true);
        onFocus && onFocus();
      }, 520);
      return () => clearTimeout(t);
    }
  }, [autoFocus]);
  return <div style={{
    position: 'relative',
    paddingTop: 20,
    display: 'flex',
    flexDirection: 'column'
  }}>
      <span style={{
      position: 'absolute',
      left: 0,
      top: floated ? 0 : 28,
      fontSize: floated ? 13 : 20,
      fontWeight: 500,
      letterSpacing: '.01em',
      color: error ? 'var(--destructive)' : isActive ? 'var(--tenant-primary)' : 'var(--muted-foreground)',
      pointerEvents: 'none',
      transition: 'top .18s ease, font-size .18s ease, color .18s ease'
    }}>{label}</span>
      <input type={type} inputMode={inputMode} value={value} readOnly={readOnly} onChange={e => onChange && onChange(e.target.value)} onFocus={() => {
      setFocused(true);
      onFocus && onFocus();
    }} onBlur={() => {
      setFocused(false);
      onBlur && onBlur();
    }} onClick={e => {
      e.stopPropagation();
      setFocused(true);
      onFocus && onFocus();
    }} placeholder={floated ? placeholder : ''} style={{
      height: 44,
      padding: '0 0 6px',
      border: 0,
      background: 'transparent',
      fontFamily: 'inherit',
      fontSize: 20,
      fontWeight: 500,
      color: 'var(--foreground)',
      outline: 'none',
      borderRadius: 0,
      caretColor: 'var(--tenant-primary)'
    }} />
      {}
      <div style={{
      position: 'relative',
      height: 2,
      background: error ? 'var(--destructive)' : 'var(--border)',
      marginTop: -2
    }}>
        <div style={{
        position: 'absolute',
        inset: 0,
        background: error ? 'var(--destructive)' : 'var(--tenant-primary)',
        transform: isActive ? 'scaleX(1)' : 'scaleX(0)',
        transformOrigin: 'left center',
        transition: 'transform .22s cubic-bezier(.4,0,.2,1)'
      }} />
      </div>
      {error ? <span style={{
      fontSize: 13,
      color: 'var(--destructive)',
      marginTop: 6
    }}>{error}</span> : hint ? <span style={{
      fontSize: 13,
      color: 'var(--muted-foreground)',
      marginTop: 6
    }}>{hint}</span> : null}
    </div>;
}
const TITLES = {
  whatsapp: {
    title: 'Qual o seu WhatsApp?',
    subtitle: 'Informe seu telefone WhatsApp para prosseguir'
  },
  original: {
    title: 'Simule seu empréstimo',
    subtitle: 'Complete seus dados para continuar.'
  },
  clt_focus: {
    title: 'Crédito CLT em minutos',
    subtitle: 'Veja as ofertas disponíveis para você, com desconto direto em folha.'
  },
  benefit: {
    title: 'Quanto você pode pegar?',
    subtitle: 'Informe seu celular e vamos buscar as melhores ofertas para o seu perfil.'
  },
  reassuring: {
    title: 'Vamos começar sua simulação',
    subtitle: 'Sem consulta ao SPC/Serasa. É rápido e não compromete seu CPF.'
  },
  direct: {
    title: 'Empréstimo consignado CLT',
    subtitle: 'Descubra em 2 minutos quanto você pode contratar, com parcelas que cabem no bolso.'
  }
};
function MarcaLogo({
  height = 28,
  src = null,
  maxWidth = 200
}) {
  const [override, setOverride] = useStateTR(window.__logoOverride || null);
  React.useEffect(() => {
    const handler = () => setOverride(window.__logoOverride || null);
    window.addEventListener('logo-override-changed', handler);
    return () => window.removeEventListener('logo-override-changed', handler);
  }, []);
  const [wordmark, setWordmark] = useStateTR(typeof window !== 'undefined' && window.__logoWordmark || null);
  React.useEffect(() => {
    const handler = () => setWordmark(window.__logoWordmark || null);
    window.addEventListener('logo-override-changed', handler);
    return () => window.removeEventListener('logo-override-changed', handler);
  }, []);
  const shown = src || override;
  if (shown) {
    return <img src={shown} alt="Logo" style={{
      height,
      width: 'auto',
      maxWidth,
      display: 'block',
      objectFit: 'contain'
    }} />;
  }
  if (wordmark) {
    return <span style={{
      display: 'block',
      fontSize: Math.round(height * 0.72),
      fontWeight: 700,
      letterSpacing: '-0.02em',
      color: 'var(--tenant-primary)',
      maxWidth,
      whiteSpace: 'nowrap',
      overflow: 'hidden',
      textOverflow: 'ellipsis',
      lineHeight: 1.2
    }}>{wordmark}</span>;
  }
  const ratio = 198 / 46;
  return <svg role="img" aria-label="BMG" width={height * ratio} height={height} viewBox="0 0 198 46" fill="none" style={{
    color: 'var(--tenant-primary)',
    display: 'block'
  }}>
      <path fill="currentColor" d="M24.2959 0C24.4492 0.0889312 24.6187 0.651636 24.6914 0.842773C25.0354 1.74725 25.3131 2.58181 26.0176 3.27539C25.3579 4.05478 24.0699 5.35022 23.3037 6.06543C24.1193 6.4927 24.8967 7.02103 25.6914 7.49219L25.2051 6.04785L25.6357 5.63281C27.4076 5.83638 30.6223 6.64296 31.9199 7.95898C32.3581 8.40372 32.7041 9.26497 33.4287 9.95996C34.4515 10.0988 35.9406 10.1225 37.0146 10.1709C37.1935 10.3935 37.815 10.9177 38.0781 11.1592C39.3535 12.3299 40.1668 13.2952 41.9443 13.6885C42.1851 14.7654 42.2303 15.4603 42.1338 16.5449C41.9712 18.3719 41.4139 19.1256 40.0176 20.2646C39.9728 21.1998 39.9106 22.5167 39.7119 23.3877C39.4811 24.3994 39.2103 25.911 38.1328 26.291C37.5841 26.4846 37.0632 26.6927 36.5859 27.0137C36.1619 28.3541 36.1062 30.0587 35.7441 31.3965C35.4849 32.3531 33.6828 34.0064 32.9307 34.7236C31.5025 34.949 29.713 34.4068 28.5742 35.3926C27.7414 36.1135 26.5727 36.833 25.8545 37.6455C25.6309 38.774 25.7022 40.0236 25.4736 41.1475C25.3548 41.7314 24.3707 42.652 23.9746 43.126C23.3385 43.8875 22.6981 44.6653 22.0176 45.3857C20.7434 44.5763 19.2864 43.9022 17.9277 43.0439C17.7745 42.9512 17.6907 42.9125 17.5801 42.7666C17.6119 42.4422 18.9066 40.897 19.2646 40.832C20.9349 40.533 21.1433 40.2686 21.751 38.627C21.3181 37.6948 20.9383 36.9319 20.4307 36.041C20.7435 35.3699 21.0423 34.6922 21.3271 34.0088C19.9591 32.9692 18.4253 32.4325 18.0322 30.6201C17.6983 29.0803 17.4063 27.5339 17.3135 25.9561C16.6901 26.1795 16.232 26.3443 15.6406 26.6445C15.4499 26.1616 15.2795 25.6708 15.1289 25.1738C14.9225 24.4814 14.7203 23.4492 14.3809 22.8633C14.1041 22.3863 13.1552 21.8867 12.6592 21.582C11.7708 21.0364 10.8054 20.2458 9.86426 19.835C8.77203 19.3582 7.46802 19.2226 6.31055 18.9248C4.95627 18.5765 3.91704 17.7621 2.78613 16.9805C2.21408 16.5851 1.37396 16.0679 0.950195 15.5332L0 10.5449C1.21677 9.96349 2.65248 9.39131 3.79004 8.81055C3.78537 7.29067 3.75659 5.67878 3.79883 4.16699C4.52963 4.09027 5.55212 3.91778 6.29102 3.80078C7.4571 3.61617 9.11567 3.56885 10.1182 3.0293C10.8221 2.65023 11.4181 2.00438 12.2109 1.5752C12.8745 1.90936 14.9774 3.23147 15.5938 3.21973C17.8682 3.17529 20.1787 2.75064 22.2998 1.91406C23.3666 1.49333 23.8052 1.04983 24.2959 0ZM19.1582 12.6748C19.0164 14.9414 18.9186 16.0678 20.3369 17.959C20.3278 18.2222 20.3562 18.1247 20.21 18.3506C19.842 18.1112 19.3363 17.7103 18.9736 17.4395C19.3559 19.7273 20.6008 20.6459 22.3242 21.9121C21.6178 21.8606 21.3852 21.8449 20.7295 21.5908C21.8209 22.8707 22.8687 23.6965 24.415 24.4062C23.4905 24.9678 23.178 25.0318 22.0947 25.2188C22.178 25.325 22.2642 25.429 22.3535 25.5303C22.9099 26.1568 23.3932 26.3248 24.1953 26.376C23.8393 26.7854 23.411 27.1875 23.0156 27.5625C23.8416 27.9323 24.2117 27.836 25.1055 27.7432C25.0176 28.0984 24.8233 28.5199 25.042 28.8271C25.4244 28.8553 26.1362 28.2241 26.4834 27.9639C27.074 28.4058 27.3032 28.4598 28.0127 28.5186C27.8214 28.0718 27.7241 27.7131 27.6055 27.2441C27.8795 27.3034 28.4978 27.4558 28.7471 27.3857C28.8355 27.1219 28.036 25.6911 27.8369 25.1826L28.1514 25.1748C29.0336 25.1485 31.3338 25.0289 31.9727 24.3506L31.957 24.2695L31.6934 24.1807C31.7269 24.1159 32.3129 23.899 32.4424 23.8398C33.5572 23.3304 34.4458 22.7595 35.4492 22.0713C34.8959 22.1195 34.3413 22.1513 33.7861 22.167C35.6625 21.1928 35.6224 21.1574 37.0889 19.5752C34.7776 20.7276 31.8083 20.7743 29.249 20.4863C28.8253 20.4386 28.8817 19.6738 28.9668 19.3809C29.0886 18.9613 29.4999 18.7574 29.8623 18.5752C29.3628 18.2332 29.2104 18.1388 28.6533 17.9336C27.7723 18.7549 27.4277 20.3091 25.7705 19.6191C23.118 18.5146 20.3655 15.2559 19.1582 12.6748Z" />
      <path fill="currentColor" d="M180.838 9.50089C185.537 9.54186 190.531 8.9408 194.146 12.5468C197.014 15.4064 197.728 19.5374 197.756 23.4042C197.787 27.7731 197.205 30.8822 194.084 34.0683C189.013 38.4093 179.103 37.3349 172.446 37.2528C172.663 34.6721 172.546 30.1716 172.548 27.4843L172.554 9.53116C175.262 9.49506 178.133 9.47628 180.838 9.50089ZM181.102 16.0126C180.857 20.4718 181.023 26.1506 180.992 30.705C183.201 30.7329 186.135 31.0458 187.858 29.5741C189.841 27.113 190.074 19.3619 187.388 17.1337C185.959 15.9492 182.933 15.9617 181.102 16.0126Z" />
      <path fill="currentColor" d="M62.8604 9.14372C65.3091 8.71551 70.0739 9.24872 72.2317 10.6826C75.4093 12.7957 75.7264 14.3117 76.5493 17.5519C73.9491 17.8751 70.7189 17.926 68.0635 18.0244C67.8224 16.7907 67.6681 15.9999 66.6985 15.0336C65.1122 13.4093 61.1818 14.0803 61.294 16.7234C61.3601 18.2803 64.0963 18.5265 65.2571 18.8234C69.6761 19.9604 76.4361 21.3811 77.1864 26.8559C77.8041 31.3627 75.2055 34.5701 71.3193 36.3978C69.4786 37.2706 68.2976 37.5052 66.2789 37.7595C58.2661 37.9236 54.1341 35.9417 52 27.9781C54.7357 27.691 57.615 27.6467 60.3911 27.4367C61.0051 31.4841 64.8174 33.6989 68.3437 30.6129C68.6335 30.3586 68.9562 29.3775 68.8264 29.0002C67.8207 26.0668 63.0527 26.1127 60.5442 25.066C56.9815 23.87 53.7855 22.2343 53.5448 17.9637C53.1988 11.8245 57.5935 9.71629 62.8604 9.14372Z" />
      <path fill="currentColor" fillRule="evenodd" clipRule="evenodd" d="M96.6631 21.5801C99.5773 21.5505 105.542 20.9925 107.707 22.9268C110.615 25.5255 110.421 31.3216 107.96 34.2256C105.142 36.5536 100.266 35.9571 96.6611 35.9014L96.6631 21.5801ZM101.317 24.8213C101.183 27.1312 101.167 30.2045 101.263 32.5342C102.693 32.5391 103.239 32.5951 104.565 31.9883C105.561 30.1229 106.014 26.2358 103.733 25.1562C103.154 24.8824 101.972 24.8196 101.317 24.8213Z" />
      <path fill="currentColor" d="M142.229 21.5417C145.082 21.6189 147.95 21.4417 150.823 21.5876C153.83 21.7419 155.596 23.5943 154.943 26.6326C154.637 28.0583 153.275 28.9244 152.105 29.6003C154.138 31.0588 155.086 33.6234 156.224 35.8464L153.268 35.8708L151.216 35.907C150.396 34.4778 148.699 30.0878 147.046 30.1863C146.555 30.9081 146.74 34.7204 146.73 35.9119C145.231 35.8758 143.731 35.8793 142.232 35.9236C142.193 31.1297 142.192 26.3356 142.229 21.5417ZM150.571 25.5583C149.856 24.2409 148.137 24.4652 146.8 24.5095C146.717 25.5448 146.661 26.2376 146.704 27.281C148.138 27.3089 148.865 27.4039 150.207 26.8542C150.555 26.2966 150.607 26.2177 150.571 25.5583Z" />
      <path fill="currentColor" d="M157.461 21.5616C161.57 21.5468 165.678 21.555 169.786 21.5878C169.659 22.3507 169.647 23.8585 169.621 24.6936C167.46 24.7756 164.466 24.9118 162.352 24.7116L162.278 26.6262C164.129 26.7591 167.234 26.7361 169.125 26.6754L169.154 29.8943C166.945 29.8746 164.642 29.9304 162.426 29.9517C162.315 30.8869 162.354 31.5103 162.39 32.4389C163.986 32.5374 168.355 32.5193 169.914 32.3864C169.863 33.6333 169.83 34.6702 169.962 35.9105C166.039 35.7891 161.449 35.9105 157.474 35.9154C157.445 31.1313 157.441 26.3473 157.461 21.5616Z" />
      <path fill="currentColor" d="M120.298 21.5322C120.782 23.3057 121.831 25.8058 122.519 27.6006C123.585 30.3371 124.568 33.1067 125.465 35.9023C123.877 35.8384 122.28 35.8561 120.69 35.8594C120.616 35.1129 120.667 33.8137 119.931 33.5625C118.307 33.5182 116.623 33.5168 114.993 33.4971C114.723 34.4388 114.586 35.0118 114.414 35.9814L109.51 35.8125C110.24 34.5591 111.25 31.6265 111.81 30.1221L115.05 21.5391C116.776 21.5604 118.567 21.5355 120.298 21.5322ZM117.649 25.7285C117.136 26.9163 116.213 28.7785 116.141 29.9844L116.309 30.293C116.72 30.3569 116.779 30.3737 117.188 30.3311C117.655 30.3081 118.633 30.3074 119.003 30.127C118.966 29.3963 118.156 26.1423 117.649 25.7285Z" />
      <path fill="currentColor" d="M79.7699 21.555L84.3144 21.5304C84.3374 23.7797 83.7185 30.4981 85.0899 32.0337C85.4916 32.4832 86.0846 32.7129 86.6789 32.7392C87.2257 32.7638 87.7369 32.5981 88.132 32.2109C89.4952 30.8738 88.9515 23.7124 88.9977 21.5599L93.6525 21.5714L93.6609 25.0758C93.6804 27.9453 94.0927 31.8992 92.0647 34.1977C89.9969 36.7407 83.6209 36.7341 81.4502 34.4405C79.0716 31.9271 79.8037 24.9462 79.7699 21.555Z" />
      <path fill="currentColor" d="M131.995 21.4254C136.27 21.1121 138.156 22.1571 140.139 25.9552C138.694 26.1488 137.251 26.3604 135.811 26.5918C134.124 23.8289 131.379 23.8273 130.636 27.1972C129.867 30.6868 131.322 34.7391 135.388 31.6465C135.562 31.1822 135.744 30.4997 135.892 30.0075L137.601 30.4292L140.318 31.1658C138.309 35.8662 133.373 37.6151 128.823 34.9672C124.697 32.5653 124.954 23.8814 129.606 22.0603C130.506 21.7093 131.017 21.5846 131.995 21.4254Z" />
    </svg>;
}
function TermosRedesigned({
  titleKey = 'clt_focus',
  onContinue,
  consentCheckbox = false
}) {
  const {
    openFaq
  } = window.useFAQ ? window.useFAQ() : {
    openFaq: () => {}
  };
  const [phone, setPhone] = useStateTR('');
  const [touched, setTouched] = useStateTR(false);
  const [cpf, setCpf] = useStateTR('');
  const [cpfTouched, setCpfTouched] = useStateTR(false);
  const [activeField, setActiveField] = useStateTR('phone');
  const [kbOpen, setKbOpen] = useStateTR(false);
  const [consent, setConsent] = useStateTR(false);
  const phoneDigits = phone.replace(/\D/g, '');
  const phoneValid = phoneDigits.length === 11;
  const showPhoneError = touched && phoneDigits.length > 0 && !phoneValid;
  const cpfDigits = cpf.replace(/\D/g, '');
  const cpfValid = cpfDigits.length === 11;
  const showCpfError = cpfTouched && activeField !== 'cpf' && cpfDigits.length > 0 && !cpfValid;
  const canContinue = phoneValid && (!consentCheckbox || consent);
  const t = TITLES[titleKey] || TITLES.clt_focus;
  const pressKey = digit => {
    if (activeField === 'cpf') {
      const next = (cpfDigits + digit).slice(0, 11);
      setCpf(formatCpf(next));
      if (!cpfTouched) setCpfTouched(true);
    } else {
      const next = (phoneDigits + digit).slice(0, 11);
      setPhone(formatPhone(next));
      if (!touched) setTouched(true);
    }
  };
  const pressBack = () => {
    if (activeField === 'cpf') {
      if (cpfDigits.length === 0) {
        setActiveField('phone');
        return;
      }
      setCpf(formatCpf(cpfDigits.slice(0, -1)));
    } else {
      setPhone(formatPhone(phoneDigits.slice(0, -1)));
    }
  };
  return <div data-screen-label="01 Termos" onClick={() => {
    if (kbOpen) setKbOpen(false);
  }} style={{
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
      {}
      <header style={{
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      padding: '12px 20px 8px',
      position: 'relative'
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
          <IcHelp size={18} />
        </button>
      </header>

      {}
      <div style={{
      flex: 1,
      padding: '12px 24px 4px',
      display: 'flex',
      flexDirection: 'column',
      gap: 24,
      overflow: 'hidden',
      minHeight: 0
    }}>
        {}
        <div style={{
        display: 'flex',
        flexDirection: 'column',
        gap: 10,
        textAlign: 'left',
        animation: 'fadeSlideUp 0.4s ease-out'
      }}>
          <h1 style={{
          margin: 0,
          fontSize: 26,
          fontWeight: 700,
          letterSpacing: '-0.02em',
          color: 'var(--foreground)',
          lineHeight: 1.2,
          textWrap: 'pretty'
        }}>{t.title}</h1>
          <p style={{
          margin: 0,
          fontSize: 15,
          color: 'var(--muted-foreground)',
          lineHeight: 1.5,
          maxWidth: 320,
          textWrap: 'pretty'
        }}>{t.subtitle}</p>
        </div>

        {}
        <UnderlineField label="Celular (com DDD)" value={phone} readOnly autoFocus active={kbOpen && activeField === 'phone'} onFocus={() => {
        setActiveField('phone');
        setKbOpen(true);
      }} placeholder="(00) 00000-0000" inputMode="none" type="tel" error={showPhoneError ? 'Informe o DDD + 9 dígitos.' : null} />


      </div>

      {}
      <div style={{
      padding: kbOpen ? '10px 20px 14px' : '8px 20px 44px',
      display: 'flex',
      flexDirection: 'column',
      gap: 10,
      flexShrink: 0,
      background: 'var(--background)',
      position: 'relative',
      zIndex: 20,
      transform: kbOpen ? 'translateY(-227px)' : 'translateY(0)',
      transition: 'transform .26s cubic-bezier(.32,.72,0,1), padding .24s ease'
    }}>
        {consentCheckbox ? <label style={{
        display: 'flex',
        alignItems: 'flex-start',
        gap: 10,
        cursor: 'pointer',
        textAlign: 'left',
        padding: '2px 2px'
      }}>
            <span role="checkbox" aria-checked={consent} tabIndex={0} onKeyDown={e => {
          if (e.key === ' ' || e.key === 'Enter') {
            e.preventDefault();
            setConsent(!consent);
          }
        }} style={{
          flexShrink: 0,
          width: 22,
          height: 22,
          borderRadius: 6,
          border: consent ? '2px solid var(--tenant-primary)' : '2px solid var(--border)',
          background: consent ? 'var(--tenant-primary)' : 'var(--background)',
          display: 'grid',
          placeItems: 'center',
          transition: 'background .15s ease, border-color .15s ease',
          marginTop: 1
        }}>
              <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round" style={{
            opacity: consent ? 1 : 0,
            transform: consent ? 'scale(1)' : 'scale(.6)',
            transition: 'all .15s ease'
          }}>
                <polyline points="20 6 9 17 4 12" />
              </svg>
            </span>
            <input type="checkbox" checked={consent} onChange={e => setConsent(e.target.checked)} style={{
          position: 'absolute',
          opacity: 0,
          width: 0,
          height: 0
        }} />
            <span style={{
          fontSize: 12,
          lineHeight: 1.5,
          color: 'var(--muted-foreground)'
        }}>
              Autorizo os{' '}
              <a href="#" onClick={e => e.stopPropagation()} style={{
            color: 'var(--tenant-primary)',
            textDecoration: 'underline',
            fontWeight: 500
          }}>Termos de Uso</a>
              {' '}e comunicações via WhatsApp, telefone, SMS e e-mail.
            </span>
          </label> : <p style={{
        margin: 0,
        fontSize: 12,
        lineHeight: 1.5,
        color: 'var(--muted-foreground)',
        textAlign: 'center'
      }}>
          Ao continuar, você autoriza os{' '}
          <a href="#" style={{
          color: 'var(--tenant-primary)',
          textDecoration: 'underline',
          fontWeight: 500
        }}>Termos de Uso</a>
          {' '}e comunicações via WhatsApp, telefone, SMS e e-mail.
        </p>}

        <button disabled={!canContinue} onClick={onContinue} style={{
        width: '100%',
        height: 52,
        borderRadius: 999,
        border: 0,
        background: canContinue ? 'var(--tenant-button)' : 'color-mix(in oklab, var(--tenant-button), var(--muted) 60%)',
        color: 'var(--tenant-button-foreground)',
        fontFamily: 'inherit',
        fontSize: 16,
        fontWeight: 600,
        letterSpacing: '-0.01em',
        cursor: canContinue ? 'pointer' : 'not-allowed',
        boxShadow: canContinue ? 'var(--shadow-lg)' : 'none',
        transition: 'all .2s ease-out',
        display: 'inline-flex',
        alignItems: 'center',
        justifyContent: 'center',
        gap: 8,
        opacity: canContinue ? 1 : 0.7
      }} onMouseEnter={e => {
        if (canContinue) e.currentTarget.style.background = 'color-mix(in oklab, var(--tenant-button), #fff 10%)';
      }} onMouseLeave={e => {
        if (canContinue) e.currentTarget.style.background = 'var(--tenant-button)';
      }}>
          Continuar
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" style={{
          opacity: canContinue ? 1 : 0,
          transform: canContinue ? 'translateX(0)' : 'translateX(-4px)',
          transition: 'all .2s'
        }}>
            <path d="M5 12h14" />
            <path d="m12 5 7 7-7 7" />
          </svg>
        </button>
      </div>

      {}
      <NumericKeypad open={kbOpen} onPress={pressKey} onBackspace={pressBack} onDismiss={() => setKbOpen(false)} />
    </div>;
}
function NumericKeypad({
  open,
  onPress,
  onBackspace,
  onDismiss
}) {
  const rows = [['1', '2', '3'], ['4', '5', '6'], ['7', '8', '9'], ['', '0', 'back']];
  const keyBg = 'rgba(255,255,255,0.95)';
  const letters = {
    '2': 'ABC',
    '3': 'DEF',
    '4': 'GHI',
    '5': 'JKL',
    '6': 'MNO',
    '7': 'PQRS',
    '8': 'TUV',
    '9': 'WXYZ'
  };
  return <div onClick={e => e.stopPropagation()} style={{
    position: 'absolute',
    left: 0,
    right: 0,
    bottom: 0,
    transform: open ? 'translateY(0)' : 'translateY(100%)',
    transition: 'transform .26s cubic-bezier(.32,.72,0,1)',
    zIndex: 10,
    background: '#D1D4DB',
    paddingTop: 8,
    paddingBottom: 14,
    display: 'flex',
    flexDirection: 'column',
    gap: 9,
    boxShadow: '0 -8px 24px rgba(0,0,0,0.06)'
  }}>
      {rows.map((row, ri) => <div key={ri} style={{
      display: 'flex',
      gap: 6,
      padding: '0 6px'
    }}>
          {row.map((label, ci) => {
        if (label === '') {
          return <div key={ci} style={{
            flex: 1,
            height: 44
          }} />;
        }
        if (label === 'back') {
          return <button key={ci} onClick={onBackspace} style={{
            flex: 1,
            height: 44,
            borderRadius: 6,
            border: 0,
            background: 'transparent',
            cursor: 'pointer',
            display: 'grid',
            placeItems: 'center',
            fontFamily: 'inherit'
          }}>
                  <svg width="26" height="20" viewBox="0 0 23 17" fill="none">
                    <path d="M7 1h13a2 2 0 012 2v11a2 2 0 01-2 2H7l-6-7.5L7 1z" fill="none" stroke="#000" strokeWidth="1.6" strokeLinejoin="round" />
                    <path d="M10 5l7 7M17 5l-7 7" stroke="#000" strokeWidth="1.6" strokeLinecap="round" />
                  </svg>
                </button>;
        }
        return <button key={ci} onClick={() => onPress(label)} style={{
          flex: 1,
          height: 44,
          borderRadius: 6,
          border: 0,
          background: keyBg,
          cursor: 'pointer',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          fontFamily: '-apple-system, "SF Pro Display", system-ui',
          color: '#000',
          boxShadow: '0 1px 0 rgba(0,0,0,0.12)'
        }} onMouseDown={e => e.preventDefault()}>
                <span style={{
            fontSize: 25,
            fontWeight: 400,
            lineHeight: 1
          }}>{label}</span>
                {letters[label] && <span style={{
            fontSize: 9,
            fontWeight: 500,
            letterSpacing: '0.12em',
            marginTop: 2,
            color: '#000'
          }}>
                    {letters[label]}
                  </span>}
              </button>;
      })}
        </div>)}
    </div>;
}
Object.assign(window, {
  TermosRedesigned,
  TITLES_TR: TITLES
});