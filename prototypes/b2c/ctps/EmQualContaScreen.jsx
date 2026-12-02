const {
  useState: useStateRC,
  useEffect: useEffectRC,
  useMemo: useMemoRC,
  useRef: useRefRC
} = React;
const RC_CATALOGOS = {
  'pix-cpf-ted': {
    metodos: ['pix', 'corrente', 'poupanca'],
    pixTipos: ['cpf']
  },
  'pix-todas-ted': {
    metodos: ['pix', 'corrente', 'poupanca'],
    pixTipos: ['cpf', 'celular', 'email', 'aleatorio']
  },
  'ted': {
    metodos: ['corrente', 'poupanca'],
    pixTipos: []
  },
  'pix-cpf': {
    metodos: ['pix'],
    pixTipos: ['cpf']
  }
};
const RC_CATALOGO_OPCOES = [{
  value: 'pix-cpf-ted',
  label: 'PIX (só CPF) + conta — padrão'
}, {
  value: 'pix-todas-ted',
  label: 'PIX (todas as chaves) + conta'
}, {
  value: 'ted',
  label: 'Só conta (ex.: BTW)'
}, {
  value: 'pix-cpf',
  label: 'Só PIX CPF (ex.: V8)'
}];
window.RC_CATALOGO_OPCOES = RC_CATALOGO_OPCOES;
const RC_METODO_LABEL = {
  pix: 'PIX',
  corrente: 'Conta Corrente',
  poupanca: 'Conta Poupança'
};
const RC_PIX_LABEL = {
  cpf: 'CPF',
  celular: 'Celular',
  email: 'E-mail',
  aleatorio: 'Chave aleatória'
};
const rcMetodoInicial = metodos => metodos.length === 1 || metodos[0] === 'pix' ? metodos[0] : '';
const rcPixTipoInicial = tipos => tipos.includes('cpf') ? 'cpf' : tipos[0] || '';
const RC_POPULARES = [{
  code: '260',
  name: 'Nu Pagamentos (Nubank)',
  tint: '#820AD1'
}, {
  code: '104',
  name: 'Caixa Econômica Federal',
  tint: '#0070AF'
}, {
  code: '341',
  name: 'Itaú Unibanco',
  tint: '#EC7000'
}, {
  code: '033',
  name: 'Santander',
  tint: '#EC0000'
}, {
  code: '237',
  name: 'Bradesco',
  tint: '#CC092F'
}, {
  code: '001',
  name: 'Banco do Brasil',
  tint: '#FFE100'
}, {
  code: '077',
  name: 'Banco Inter',
  tint: '#FF7A00'
}, {
  code: '380',
  name: 'PicPay',
  tint: '#11C76F'
}, {
  code: '323',
  name: 'Mercado Pago',
  tint: '#00A8E0'
}, {
  code: '336',
  name: 'C6 Bank',
  tint: '#1F1F1F'
}, {
  code: '536',
  name: 'Neon',
  tint: '#00C9D4'
}, {
  code: '290',
  name: 'PagBank',
  tint: '#00A99D'
}, {
  code: '623',
  name: 'Banco PAN',
  tint: '#0098DA'
}, {
  code: '748',
  name: 'Sicredi',
  tint: '#3FA535'
}, {
  code: '469',
  name: 'PicPay Invest',
  tint: '#11C76F'
}];
const RC_OUTROS = [{
  code: '003',
  name: 'Banco da Amazônia'
}, {
  code: '004',
  name: 'Banco do Nordeste do Brasil'
}, {
  code: '021',
  name: 'Banestes'
}, {
  code: '025',
  name: 'Banco Alfa'
}, {
  code: '029',
  name: 'Banco Itaú Consignado'
}, {
  code: '036',
  name: 'Banco Bradesco BBI'
}, {
  code: '037',
  name: 'Banpará'
}, {
  code: '041',
  name: 'Banrisul'
}, {
  code: '047',
  name: 'Banco do Estado de Sergipe'
}, {
  code: '062',
  name: 'Hipercard Banco Múltiplo'
}, {
  code: '070',
  name: 'BRB — Banco de Brasília'
}, {
  code: '074',
  name: 'Banco J. Safra'
}, {
  code: '075',
  name: 'Banco ABN Amro'
}, {
  code: '076',
  name: 'Banco KDB do Brasil'
}, {
  code: '079',
  name: 'Banco Original do Agronegócio'
}, {
  code: '082',
  name: 'Banco Topázio'
}, {
  code: '084',
  name: 'Uniprime Norte do Paraná'
}, {
  code: '085',
  name: 'Via Credi'
}, {
  code: '089',
  name: 'Credisan Cooperativa de Crédito'
}, {
  code: '091',
  name: 'Unicred Central RS'
}, {
  code: '092',
  name: 'BRK S.A. Crédito, Financiamento'
}, {
  code: '093',
  name: 'Pólocred SCMEPP'
}, {
  code: '094',
  name: 'Banco Finaxis'
}, {
  code: '096',
  name: 'Banco B3'
}, {
  code: '097',
  name: 'Credisis Central de Cooperativas'
}, {
  code: '099',
  name: 'Uniprime Central'
}, {
  code: '107',
  name: 'Banco Bocom BBM'
}, {
  code: '121',
  name: 'Banco Agibank'
}, {
  code: '133',
  name: 'Cresol Confederação'
}, {
  code: '136',
  name: 'Unicred Cooperativa'
}, {
  code: '197',
  name: 'Stone Pagamentos'
}, {
  code: '208',
  name: 'Banco BTG Pactual'
}, {
  code: '212',
  name: 'Banco Original'
}, {
  code: '218',
  name: 'Banco BS2'
}, {
  code: '222',
  name: 'Banco Credit Agricole Brasil'
}, {
  code: '224',
  name: 'Banco Fibra'
}, {
  code: '233',
  name: 'Banco Cifra'
}, {
  code: '241',
  name: 'Banco Clássico'
}, {
  code: '243',
  name: 'Banco Master'
}, {
  code: '246',
  name: 'Banco ABC Brasil'
}, {
  code: '254',
  name: 'Paraná Banco'
}, {
  code: '263',
  name: 'Cademi Crédito'
}, {
  code: '265',
  name: 'Banco Fator'
}, {
  code: '269',
  name: 'Banco HSBC'
}, {
  code: '274',
  name: 'Money Plus SCMEPP'
}, {
  code: '280',
  name: 'Will Financeira'
}, {
  code: '318',
  name: 'Banco BMG'
}, {
  code: '320',
  name: 'China Construction Bank Brasil'
}, {
  code: '332',
  name: 'Acesso Soluções de Pagamento'
}, {
  code: '335',
  name: 'Banco Digio'
}, {
  code: '340',
  name: 'Super Pagamentos'
}, {
  code: '342',
  name: 'Creditas Sociedade de Crédito'
}, {
  code: '348',
  name: 'Banco XP'
}, {
  code: '364',
  name: 'Gerencianet Pagamentos'
}, {
  code: '376',
  name: 'Banco J.P. Morgan'
}, {
  code: '389',
  name: 'Banco Mercantil do Brasil'
}, {
  code: '394',
  name: 'Banco Bradesco Financiamentos'
}, {
  code: '399',
  name: 'Kirton Bank'
}, {
  code: '412',
  name: 'Banco Capital'
}, {
  code: '422',
  name: 'Banco Safra'
}, {
  code: '456',
  name: 'Banco MUFG Brasil'
}, {
  code: '461',
  name: 'Asaas Gestão Financeira'
}, {
  code: '473',
  name: 'Banco Caixa Geral Brasil'
}, {
  code: '477',
  name: 'Citibank N.A.'
}, {
  code: '479',
  name: 'Banco ItauBank'
}, {
  code: '600',
  name: 'Banco Luso Brasileiro'
}, {
  code: '604',
  name: 'Banco Industrial do Brasil'
}, {
  code: '610',
  name: 'Banco VR'
}, {
  code: '611',
  name: 'Banco Paulista'
}, {
  code: '612',
  name: 'Banco Guanabara'
}, {
  code: '613',
  name: 'Omni Banco'
}, {
  code: '626',
  name: 'Banco C6 Consignado'
}, {
  code: '630',
  name: 'Banco Smartbank'
}, {
  code: '633',
  name: 'Banco Rendimento'
}, {
  code: '634',
  name: 'Banco Triângulo'
}, {
  code: '637',
  name: 'Banco Sofisa'
}, {
  code: '643',
  name: 'Banco Pine'
}, {
  code: '652',
  name: 'Itaú Unibanco Holding'
}, {
  code: '653',
  name: 'Banco Voiter'
}, {
  code: '654',
  name: 'Banco Digimais'
}, {
  code: '655',
  name: 'Banco Votorantim (BV)'
}, {
  code: '707',
  name: 'Banco Daycoval'
}, {
  code: '712',
  name: 'Banco Ourinvest'
}, {
  code: '739',
  name: 'Banco Cetelem'
}, {
  code: '741',
  name: 'Banco Ribeirão Preto'
}, {
  code: '743',
  name: 'Banco Semear'
}, {
  code: '745',
  name: 'Banco Citibank'
}, {
  code: '746',
  name: 'Banco Modal'
}, {
  code: '747',
  name: 'Banco Rabobank International'
}, {
  code: '751',
  name: 'Scotiabank Brasil'
}, {
  code: '752',
  name: 'Banco BNP Paribas Brasil'
}, {
  code: '755',
  name: 'Bank of America Merrill Lynch'
}, {
  code: '756',
  name: 'Banco Sicoob'
}, {
  code: '757',
  name: 'Banco Keb Hana do Brasil'
}];
const RC_AGENCIA_UNICA = {
  '077': 'Inter',
  '212': 'Banco Original',
  '260': 'Nubank',
  '335': 'Digio',
  '336': 'C6 Bank',
  '623': 'PAN'
};
const rcDigitos = v => String(v || '').replace(/\D/g, '');
const rcTodosIguais = d => d.length > 0 && /^(\d)\1+$/.test(d);
const rcSequencial = d => d.length >= 3 && '0123456789'.includes(d);
const rcMaskCPF = v => {
  const d = rcDigitos(v).slice(0, 11);
  return d.replace(/(\d{3})(\d)/, '$1.$2').replace(/(\d{3})(\d)/, '$1.$2').replace(/(\d{3})(\d{1,2})$/, '$1-$2');
};
const rcMaskPhone = v => {
  const d = rcDigitos(v).slice(0, 11);
  if (d.length <= 2) return d.length ? `(${d}` : '';
  if (d.length <= 6) return `(${d.slice(0, 2)}) ${d.slice(2)}`;
  if (d.length <= 10) return `(${d.slice(0, 2)}) ${d.slice(2, 6)}-${d.slice(6)}`;
  return `(${d.slice(0, 2)}) ${d.slice(2, 7)}-${d.slice(7)}`;
};
const rcMaskPixKey = (tipo, valor) => {
  if (tipo === 'cpf') return rcMaskCPF(valor);
  if (tipo !== 'celular') return valor;
  const temDdi = valor.trim().startsWith('+') || rcDigitos(valor).length > 11;
  return temDdi ? valor.trim() : rcMaskPhone(valor);
};
const RC_COPY_CHAVE = {
  cpf: {
    label: 'Chave PIX (CPF)',
    placeholder: 'Informe o CPF da consulta',
    hint: 'A chave deve ser o CPF utilizado na consulta.',
    inputMode: 'numeric'
  },
  celular: {
    label: 'Chave PIX (celular)',
    placeholder: '(11) 91234-5678',
    hint: 'Celular com DDD, cadastrado como chave PIX no CPF utilizado na simulação.',
    inputMode: 'tel'
  },
  email: {
    label: 'Chave PIX (e-mail)',
    placeholder: 'seunome@email.com',
    hint: 'E-mail cadastrado como chave PIX no CPF utilizado na simulação.',
    inputMode: 'email'
  },
  aleatorio: {
    label: 'Chave PIX (aleatória)',
    placeholder: '123e4567-e89b-12d3-a456-426614174000',
    hint: 'Copie a chave do app do seu banco. Ela precisa estar vinculada ao CPF utilizado na simulação.',
    inputMode: 'text'
  }
};
const RC_COPY_CHAVE_FALLBACK = {
  label: 'Chave PIX',
  placeholder: 'Informe sua chave PIX',
  hint: 'A chave PIX deve estar vinculada ao CPF utilizado na simulação.',
  inputMode: 'text'
};
function rcErroChavePix(tipo, chave, cpf) {
  if (!tipo) return 'Selecione o tipo de chave PIX';
  if (tipo === 'cpf') {
    const d = rcDigitos(chave);
    if (d.length !== 11) return 'Informe o CPF completo (11 dígitos)';
    if (d !== rcDigitos(cpf)) return 'A chave PIX deve estar vinculada ao CPF utilizado para consulta de oferta.';
    return null;
  }
  const n = chave.trim();
  if (!n) return 'Informe a chave PIX';
  if (tipo === 'celular') return /^(?:55)?[1-9]{2}9\d{8}$/.test(rcDigitos(n)) ? null : 'Informe o celular com DDD, como (11) 91234-5678';
  if (tipo === 'email') {
    if (n.length > 77) return 'O e-mail da chave PIX pode ter até 77 caracteres';
    return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(n.toLowerCase()) ? null : 'Esse e-mail não parece completo. Confira e tente de novo.';
  }
  if (tipo === 'aleatorio') {
    return /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(n) ? null : 'Chave aleatória inválida. Copie a chave do app do seu banco.';
  }
  return null;
}
function rcErroAgencia(v) {
  const d = rcDigitos(v);
  if (!d) return null;
  if (d.length < 4) return 'A agência deve ter 4 dígitos';
  if (rcTodosIguais(d) || rcSequencial(d)) return 'Informe um número de agência válido';
  return null;
}
const rcLimparConta = valor => {
  const [antes = '', ...depois] = String(valor).toUpperCase().split('X');
  const d = rcDigitos(antes);
  return depois.length > 0 && d !== '' ? `${d}X` : d;
};
function rcErroConta(conta, banco) {
  const c = rcLimparConta(conta);
  if (!c) return null;
  if (c.endsWith('X') && banco && banco !== '001') return 'O dígito X só existe em contas do Banco do Brasil. Confira o número da conta.';
  if (c.length < 5) return 'A conta deve ter pelo menos 5 dígitos (incluindo o dígito)';
  const semDv = banco === '104' ? c.slice(0, -1).replace(/^0+(?=\d)/, '') : c.slice(0, -1);
  if (semDv.length + 1 > 12) return 'A conta com dígito não pode ter mais de 12 dígitos';
  const d = rcDigitos(c);
  if (rcTodosIguais(d) || rcSequencial(d)) return 'Informe um número de conta válido';
  return null;
}
const rcTipoCaixa = (banco, conta) => {
  if (banco !== '104') return null;
  const primeiro = rcDigitos(conta).replace(/^0+(?=\d)/, '')[0] || '';
  return {
    4: 'corrente',
    5: 'corrente',
    6: 'corrente',
    7: 'poupanca',
    8: 'poupanca',
    9: 'poupanca'
  }[primeiro] || null;
};
const rcContaFormatada = c => c.length > 1 ? `${c.slice(0, -1)}-${c.slice(-1)}` : c;
const RCIcon = ({
  name,
  size = 20,
  sw = 1.8
}) => {
  const p = {
    width: size,
    height: size,
    viewBox: '0 0 24 24',
    fill: 'none',
    stroke: 'currentColor',
    strokeWidth: sw,
    strokeLinecap: 'round',
    strokeLinejoin: 'round',
    style: {
      flexShrink: 0
    }
  };
  if (name === 'pix') return <svg {...p}><rect x="3" y="3" width="5" height="5" rx="1" /><rect x="16" y="3" width="5" height="5" rx="1" /><rect x="3" y="16" width="5" height="5" rx="1" /><path d="M21 16h-3a2 2 0 0 0-2 2v3" /><path d="M21 21v.01" /><path d="M12 7v3a2 2 0 0 1-2 2H7" /><path d="M3 12h.01" /><path d="M12 3h.01" /><path d="M12 16v.01" /><path d="M16 12h1" /><path d="M21 12v.01" /><path d="M12 21v-1" /></svg>;
  if (name === 'corrente') return <svg {...p}><path d="M19 7V4a1 1 0 0 0-1-1H5a2 2 0 0 0 0 4h15a1 1 0 0 1 1 1v4h-3a2 2 0 0 0 0 4h3a1 1 0 0 0 1-1v-2a1 1 0 0 0-1-1" /><path d="M3 5v14a2 2 0 0 0 2 2h15a1 1 0 0 0 1-1v-4" /></svg>;
  if (name === 'poupanca') return <svg {...p}><path d="M11 17h3v2a1 1 0 0 0 1 1h2a1 1 0 0 0 1-1v-3a3.16 3.16 0 0 0 2-2h1a1 1 0 0 0 1-1v-2a1 1 0 0 0-1-1h-1a5 5 0 0 0-2-4V3a4 4 0 0 0-3.2 1.6l-.3.4H11a6 6 0 0 0-6 6v1a5 5 0 0 0 2 4v3a1 1 0 0 0 1 1h2a1 1 0 0 0 1-1z" /><path d="M16 10h.01" /><path d="M2 8v1a2 2 0 0 0 2 2h1" /></svg>;
  if (name === 'chevron-down') return <svg {...p}><path d="m6 9 6 6 6-6" /></svg>;
  if (name === 'x') return <svg {...p}><path d="M18 6 6 18" /><path d="m6 6 12 12" /></svg>;
  if (name === 'check') return <svg {...p}><path d="M20 6 9 17l-5-5" /></svg>;
  if (name === 'search') return <svg {...p}><circle cx="11" cy="11" r="8" /><path d="m21 21-4.3-4.3" /></svg>;
  if (name === 'info') return <svg {...p}><circle cx="12" cy="12" r="10" /><path d="M12 16v-4" /><path d="M12 8h.01" /></svg>;
  if (name === 'alert') return <svg {...p}><circle cx="12" cy="12" r="10" /><line x1="12" x2="12" y1="8" y2="12" /><line x1="12" x2="12.01" y1="16" y2="16" /></svg>;
  if (name === 'loader') return <svg {...p} style={{
    flexShrink: 0,
    animation: 'rc-spin 1s linear infinite'
  }}><path d="M21 12a9 9 0 1 1-6.219-8.56" /></svg>;
  return null;
};
function RCLabel({
  floated,
  color,
  children
}) {
  return <span style={{
    position: 'absolute',
    left: 0,
    pointerEvents: 'none',
    fontWeight: 500,
    letterSpacing: '0.01em',
    top: floated ? 0 : 28,
    fontSize: floated ? 13 : 20,
    color,
    transition: 'all .2s'
  }}>{children}</span>;
}
function RCUnderline({
  focused,
  error
}) {
  return <div style={{
    position: 'relative',
    marginTop: -2,
    height: 2,
    background: error ? 'var(--destructive)' : 'var(--border)'
  }}>
      {!error && <div style={{
      position: 'absolute',
      inset: 0,
      transformOrigin: 'left',
      background: 'var(--tenant-primary)',
      transform: focused ? 'scaleX(1)' : 'scaleX(0)',
      transition: 'transform .22s cubic-bezier(.4,0,.2,1)'
    }} />}
    </div>;
}
function RCHintOrError({
  error,
  hint
}) {
  if (error) {
    return <span role="alert" style={{
      marginTop: 6,
      display: 'flex',
      alignItems: 'center',
      gap: 6,
      fontSize: 13,
      color: 'var(--destructive)'
    }}>
        <RCIcon name="alert" size={14} sw={2.4} />{error}
      </span>;
  }
  return hint ? <span style={{
    marginTop: 6,
    fontSize: 13,
    lineHeight: 1.4,
    color: 'var(--muted-foreground)'
  }}>{hint}</span> : null;
}
function RCField({
  label,
  ariaLabel,
  value,
  onChange,
  onBlur,
  placeholder,
  hint,
  error,
  readOnly,
  inputMode = 'text',
  maxLength,
  onFocusChange,
  suffix,
  autoFocus,
  autoCapitalize
}) {
  const [focused, setFocused] = useStateRC(false);
  const ref = useRefRC(null);
  useEffectRC(() => {
    if (!autoFocus) return;
    const t = setTimeout(() => ref.current && ref.current.focus(), 120);
    return () => clearTimeout(t);
  }, [autoFocus]);
  const floated = !label || focused || !!value || readOnly;
  const labelColor = error ? 'var(--destructive)' : focused ? 'var(--tenant-primary)' : 'var(--muted-foreground)';
  return <div style={{
    display: 'flex',
    flexDirection: 'column'
  }}>
      <label style={{
      position: 'relative',
      display: 'flex',
      flexDirection: 'column',
      paddingTop: label ? 20 : 0
    }}>
        {label && <RCLabel floated={floated} color={labelColor}>{label}</RCLabel>}
        <span style={{
        display: 'flex',
        alignItems: 'center',
        gap: 8
      }}>
        <input ref={ref} aria-label={ariaLabel || label} autoCapitalize={autoCapitalize} value={value} readOnly={readOnly} inputMode={inputMode} maxLength={maxLength} placeholder={floated ? placeholder : ''} autoComplete="off" autoCorrect="off" spellCheck={false} aria-invalid={!!error || undefined} onFocus={() => {
          setFocused(true);
          onFocusChange && onFocusChange(true, inputMode, readOnly);
        }} onBlur={() => {
          setFocused(false);
          onFocusChange && onFocusChange(false);
          onBlur && onBlur();
        }} onChange={e => onChange && onChange(e.target.value)} style={{
          height: 44,
          width: '100%',
          minWidth: 0,
          border: 0,
          background: 'transparent',
          padding: '0 0 6px',
          fontFamily: 'inherit',
          fontSize: 20,
          fontWeight: 500,
          outline: 'none',
          color: readOnly ? 'var(--muted-foreground)' : 'var(--foreground)',
          caretColor: 'var(--tenant-primary)'
        }} />
        {suffix && <span style={{
          flexShrink: 0,
          display: 'inline-flex',
          color: 'var(--muted-foreground)',
          paddingBottom: 6
        }}>{suffix}</span>}
        </span>
        <RCUnderline focused={focused && !readOnly} error={error} />
      </label>
      <RCHintOrError error={error} hint={hint} />
    </div>;
}
function RCSelectTrigger({
  label,
  placeholder,
  value,
  onClick,
  active,
  hasError
}) {
  const filled = !!value;
  const labelColor = hasError ? 'var(--destructive)' : active ? 'var(--tenant-primary)' : 'var(--muted-foreground)';
  return <div style={{
    position: 'relative',
    display: 'flex',
    flexDirection: 'column',
    paddingTop: 20
  }}>
      <span style={{
      position: 'absolute',
      top: 0,
      left: 0,
      fontSize: 13,
      fontWeight: 500,
      letterSpacing: '0.01em',
      color: labelColor
    }}>
        {label}
      </span>
      <button type="button" onClick={onClick} style={{
      all: 'unset',
      boxSizing: 'border-box',
      cursor: 'pointer',
      height: 44,
      width: '100%',
      paddingBottom: 6,
      display: 'flex',
      alignItems: 'center',
      gap: 8,
      fontSize: 20,
      fontWeight: 500,
      color: filled ? 'var(--foreground)' : 'var(--muted-foreground)'
    }}>
        <span style={{
        flex: 1,
        minWidth: 0,
        display: 'flex',
        alignItems: 'center',
        gap: 8,
        overflow: 'hidden',
        whiteSpace: 'nowrap',
        opacity: filled ? 1 : 0.6
      }}>
          {filled ? value : placeholder}
        </span>
        <span style={{
        color: 'var(--muted-foreground)',
        display: 'inline-flex'
      }}><RCIcon name="chevron-down" size={20} sw={2} /></span>
      </button>
      <RCUnderline focused={active} error={hasError} />
    </div>;
}
const RCErro = ({
  children
}) => children ? <p style={{
  margin: '8px 0 0',
  fontSize: 14,
  color: 'var(--destructive)'
}}>{children}</p> : null;
function RCBadge({
  code,
  tint,
  small
}) {
  const s = small ? 24 : 48;
  const bg = tint || 'var(--muted)';
  const fg = tint ? rcContrasting(tint) : 'var(--muted-foreground)';
  return <span style={{
    height: s,
    minWidth: s,
    padding: small ? '0 4px' : '0 6px',
    borderRadius: small ? 6 : 12,
    flexShrink: 0,
    display: 'grid',
    placeItems: 'center',
    background: bg,
    color: fg,
    fontSize: small ? 11 : 13,
    fontWeight: 700,
    fontVariantNumeric: 'tabular-nums',
    boxSizing: 'border-box'
  }}>{code}</span>;
}
function rcContrasting(hex) {
  const h = hex.replace('#', '');
  const r = parseInt(h.slice(0, 2), 16),
    g = parseInt(h.slice(2, 4), 16),
    b = parseInt(h.slice(4, 6), 16);
  return (r * 299 + g * 587 + b * 114) / 1000 > 150 ? '#111' : '#fff';
}
function RCSheet({
  open,
  title,
  onClose,
  children,
  footer,
  search,
  maxHeight = '85%'
}) {
  if (!open) return null;
  return <div role="dialog" aria-modal="true" aria-label={title} onClick={onClose} style={{
    position: 'absolute',
    inset: 0,
    zIndex: 40,
    background: 'rgba(0,0,0,.5)',
    display: 'flex',
    flexDirection: 'column',
    justifyContent: 'flex-end',
    animation: 'rc-overlay-in .2s ease-out'
  }}>
      <div onClick={e => e.stopPropagation()} style={{
      background: 'var(--popover)',
      borderTopLeftRadius: 24,
      borderTopRightRadius: 24,
      maxHeight,
      display: 'flex',
      flexDirection: 'column',
      overflow: 'hidden',
      animation: 'rc-sheet-in .3s cubic-bezier(.32,.72,0,1)'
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
        flexShrink: 0,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        gap: 12,
        padding: '4px 20px 12px'
      }}>
          <h2 style={{
          margin: 0,
          fontSize: 17,
          fontWeight: 700,
          letterSpacing: '-0.02em',
          color: 'var(--foreground)'
        }}>{title}</h2>
          <button type="button" aria-label="Fechar" onClick={onClose} style={{
          width: 32,
          height: 32,
          borderRadius: 999,
          border: 0,
          background: 'var(--muted)',
          color: 'var(--foreground)',
          display: 'grid',
          placeItems: 'center',
          cursor: 'pointer',
          flexShrink: 0
        }}><RCIcon name="x" size={16} sw={2.4} /></button>
        </div>
        {search}
        <div style={{
        flex: 1,
        minHeight: 0,
        overflowY: 'auto',
        padding: '0 16px 20px'
      }}>
          {children}
          {footer}
        </div>
      </div>
    </div>;
}
function RCOptionRow({
  selected,
  onClick,
  leading,
  label,
  description
}) {
  return <li>
      <button type="button" onClick={onClick} aria-pressed={selected} style={{
      all: 'unset',
      boxSizing: 'border-box',
      cursor: 'pointer',
      width: '100%',
      minHeight: 76,
      display: 'flex',
      alignItems: 'center',
      gap: 14,
      padding: '12px 14px',
      borderRadius: 16,
      border: `1.5px solid ${selected ? 'var(--tenant-primary)' : 'var(--border)'}`,
      background: selected ? 'color-mix(in oklab, var(--tenant-primary) 8%, var(--background))' : 'var(--background)'
    }}>
        {leading}
        <span style={{
        flex: 1,
        minWidth: 0,
        display: 'flex',
        flexDirection: 'column'
      }}>
          <span style={{
          fontSize: 16,
          fontWeight: 600,
          lineHeight: 1.35,
          letterSpacing: '-0.01em',
          color: 'var(--foreground)'
        }}>{label}</span>
          {description && <span style={{
          fontSize: 13,
          color: 'var(--muted-foreground)'
        }}>{description}</span>}
        </span>
        <span style={{
        width: 24,
        height: 24,
        borderRadius: 999,
        flexShrink: 0,
        display: 'grid',
        placeItems: 'center',
        boxSizing: 'border-box',
        border: `1.5px solid ${selected ? 'var(--tenant-primary)' : 'var(--border)'}`,
        background: selected ? 'var(--tenant-primary)' : 'transparent',
        color: 'var(--primary-foreground, #fff)'
      }}>{selected && <RCIcon name="check" size={14} sw={3} />}</span>
      </button>
    </li>;
}
const RCSectionTitle = ({
  children
}) => <li style={{
  listStyle: 'none',
  padding: '8px 4px 4px',
  fontSize: 11,
  fontWeight: 600,
  textTransform: 'uppercase',
  letterSpacing: '0.06em',
  color: 'var(--muted-foreground)'
}}>{children}</li>;
function RCMetodoTile({
  metodo,
  selected
}) {
  return <span style={{
    width: 48,
    height: 48,
    borderRadius: 12,
    flexShrink: 0,
    display: 'grid',
    placeItems: 'center',
    background: selected ? 'var(--background)' : 'var(--muted)',
    color: selected ? 'var(--tenant-primary)' : 'var(--foreground)'
  }}><RCIcon name={metodo} size={28} /></span>;
}
function RCNotaContaSalario() {
  return <div style={{
    margin: '12px 4px 0',
    display: 'flex',
    alignItems: 'flex-start',
    gap: 10,
    borderRadius: 12,
    border: '1px solid var(--border)',
    background: 'var(--muted)',
    padding: '12px 14px'
  }}>
      <span style={{
      marginTop: 1,
      width: 22,
      height: 22,
      borderRadius: 999,
      flexShrink: 0,
      display: 'grid',
      placeItems: 'center',
      border: '1px solid var(--border)',
      background: 'var(--background)',
      color: 'var(--muted-foreground)'
    }}>
        <RCIcon name="info" size={12} sw={2.4} />
      </span>
      <p style={{
      margin: 0,
      fontSize: 12.5,
      lineHeight: 1.45,
      color: 'var(--muted-foreground)'
    }}>
        <span style={{
        fontWeight: 600,
        color: 'var(--foreground)'
      }}>Conta salário não é aceita.</span>{' '}
        Por regra do Banco Central, ela só recebe depósitos do seu empregador. Use uma conta corrente ou poupança no seu CPF.
      </p>
    </div>;
}
function RCBancoSheet({
  open,
  onClose,
  onPick,
  selected
}) {
  const [q, setQ] = useStateRC('');
  useEffectRC(() => {
    if (open) setQ('');
  }, [open]);
  const termo = q.trim().toLowerCase();
  const casa = b => !termo || b.name.toLowerCase().includes(termo) || b.code.includes(termo);
  const pop = RC_POPULARES.filter(casa);
  const out = RC_OUTROS.filter(casa);
  const row = b => <RCOptionRow key={b.code} selected={selected === b.code} onClick={() => onPick(b.code)} leading={<RCBadge code={b.code} tint={b.tint} />} label={b.name} description={`Código ${b.code}`} />;
  return <RCSheet open={open} title="Selecione seu banco" onClose={onClose} search={<div style={{
    padding: '0 20px 12px',
    flexShrink: 0
  }}>
          <div style={{
      height: 44,
      borderRadius: 12,
      background: 'var(--muted)',
      padding: '0 14px',
      display: 'flex',
      alignItems: 'center',
      gap: 10,
      color: 'var(--muted-foreground)'
    }}>
            <RCIcon name="search" size={16} sw={2} />
            <input value={q} onChange={e => setQ(e.target.value)} placeholder="Buscar banco..." aria-label="Buscar banco" style={{
        flex: 1,
        minWidth: 0,
        border: 0,
        background: 'transparent',
        outline: 'none',
        fontFamily: 'inherit',
        fontSize: 15,
        color: 'var(--foreground)'
      }} />
          </div>
        </div>}>
      {pop.length + out.length === 0 ? <p style={{
      margin: 0,
      padding: '32px 16px',
      textAlign: 'center',
      fontSize: 14,
      color: 'var(--muted-foreground)'
    }}>Nenhum banco encontrado</p> : <ul style={{
      margin: 0,
      padding: 0,
      listStyle: 'none',
      display: 'flex',
      flexDirection: 'column',
      gap: 12
    }}>
          {pop.length > 0 && <RCSectionTitle>Mais comuns</RCSectionTitle>}
          {pop.map(row)}
          {out.length > 0 && <RCSectionTitle>Outros</RCSectionTitle>}
          {out.map(row)}
        </ul>}
    </RCSheet>;
}
function EmQualContaScreen({
  onContinue,
  onBack,
  needsKeyboard,
  catalogo = 'pix-cpf-ted',
  cpf = '123.456.789-09'
}) {
  const {
    openFaq
  } = window.useFAQ ? window.useFAQ() : {
    openFaq: () => {}
  };
  const cat = RC_CATALOGOS[catalogo] || RC_CATALOGOS['pix-cpf-ted'];
  const metodos = cat.metodos;
  const pixTipos = cat.pixTipos;
  const inicialPix = rcPixTipoInicial(pixTipos);
  const [tipoConta, setTipoConta] = useStateRC(rcMetodoInicial(metodos));
  const [pixTipo, setPixTipo] = useStateRC(inicialPix);
  const [pixChave, setPixChave] = useStateRC(inicialPix === 'cpf' ? rcMaskCPF(cpf) : '');
  const [banco, setBanco] = useStateRC('');
  const [agenciaDigitada, setAgenciaDigitada] = useStateRC('');
  const [conta, setConta] = useStateRC('');
  const [tocados, setTocados] = useStateRC({
    agencia: false,
    conta: false,
    pixChave: false
  });
  const [submitted, setSubmitted] = useStateRC(false);
  const [metodoAberto, setMetodoAberto] = useStateRC(false);
  const [tipoChaveAberto, setTipoChaveAberto] = useStateRC(false);
  const [bancoAberto, setBancoAberto] = useStateRC(false);
  const [confirmacao, setConfirmacao] = useStateRC(false);
  const [enviando, setEnviando] = useStateRC(false);
  const [foco, setFoco] = useStateRC(null);
  const algumSheet = metodoAberto || tipoChaveAberto || bancoAberto || confirmacao;
  useEffectRC(() => {
    if (typeof needsKeyboard === 'function') {
      needsKeyboard(!!foco && !algumSheet, foco === 'numeric' || foco === 'tel' ? 'numeric' : 'text');
    }
  }, [foco, algumSheet, needsKeyboard]);
  const onFocusChange = (f, mode, readOnly) => setFoco(f && !readOnly ? mode : null);
  const isPix = tipoConta === 'pix';
  const bancoSel = RC_POPULARES.concat(RC_OUTROS).find(b => b.code === banco);
  const agenciaUnica = RC_AGENCIA_UNICA[banco] || null;
  const agencia = agenciaUnica ? '0001' : agenciaDigitada;
  const erroAgencia = rcErroAgencia(agencia);
  const erroConta = rcErroConta(conta, banco);
  const erroChave = isPix ? rcErroChavePix(pixTipo, pixChave, cpf) : null;
  const contaValida = !!banco && !!agencia && !erroAgencia && !!conta && !erroConta;
  const valido = !!tipoConta && (isPix ? !erroChave : contaValida);
  const faltando = (v, msg) => submitted && !String(v).trim() ? msg : undefined;
  const erros = {
    tipoConta: faltando(tipoConta, 'Selecione a forma de recebimento'),
    tipoChave: faltando(pixTipo, 'Selecione o tipo de chave'),
    chavePix: !pixChave.trim() ? faltando(pixChave, 'Informe a chave PIX') : submitted || tocados.pixChave ? erroChave || undefined : undefined,
    banco: faltando(banco, 'Selecione um banco'),
    agencia: !agencia ? faltando(agencia, 'Informe a agência') : tocados.agencia ? erroAgencia || undefined : undefined,
    conta: !conta ? faltando(conta, 'Informe o número da conta') : tocados.conta ? erroConta || undefined : undefined
  };
  const sair = campo => setTocados(t => ({
    ...t,
    [campo]: true
  }));
  const editarConta = (novoBanco, novaConta) => {
    const antes = rcTipoCaixa(banco, conta);
    const depois = rcTipoCaixa(novoBanco, novaConta);
    if (depois && depois !== antes && metodos.includes(depois) && depois !== tipoConta) setTipoConta(depois);
  };
  const tipoIdentificado = !isPix && rcTipoCaixa(banco, conta) === tipoConta;
  const tipoChaveTravado = pixTipos.length === 1;
  const chaveTravada = pixTipo === 'cpf' && !!cpf;
  const copyChave = RC_COPY_CHAVE[pixTipo] || RC_COPY_CHAVE_FALLBACK;
  const contaAceitaX = banco === '001';
  const continuar = () => {
    setSubmitted(true);
    if (valido) setConfirmacao(true);
  };
  const confirmar = () => {
    setEnviando(true);
    setTimeout(() => {
      setEnviando(false);
      setConfirmacao(false);
      onContinue && onContinue(isPix ? {
        metodo: 'pix',
        pixTipo,
        pixChave
      } : {
        metodo: tipoConta,
        codigoBanco: banco,
        agencia,
        conta: conta.slice(0, -1),
        digitoConta: conta.slice(-1)
      });
    }, 1200);
  };
  const linhas = isPix ? [['Forma de recebimento', 'PIX'], ['Tipo de chave', RC_PIX_LABEL[pixTipo] || pixTipo], ['Chave PIX', pixChave]] : [['Banco', bancoSel ? `${bancoSel.code} - ${bancoSel.name}` : banco], ['Tipo de conta', RC_METODO_LABEL[tipoConta] || tipoConta], ['Agência', agencia], ['Conta', rcContaFormatada(conta)]];
  return <div data-screen-label="11 Em qual conta" style={{
    height: '100%',
    display: 'flex',
    flexDirection: 'column',
    background: 'var(--background)',
    position: 'relative'
  }}>
      <div style={{
      flex: 1,
      minHeight: 0,
      overflowY: 'auto',
      overflowX: 'hidden'
    }}>
        {}
        <header style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '8px 20px',
        position: 'relative'
      }}>
          <button aria-label="Voltar" onClick={onBack} style={{
          position: 'absolute',
          left: 12,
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
          color: 'var(--foreground)',
          padding: 0
        }}>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"><path d="m15 18-6-6 6-6" /></svg>
          </button>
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
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10" /><path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3" /><line x1="12" y1="17" x2="12.01" y2="17" /></svg>
          </button>
        </header>

        {}
        <div style={{
        padding: '12px 16px 0',
        display: 'flex',
        flexDirection: 'column',
        gap: 24
      }}>
          <h1 style={{
          margin: 0,
          fontSize: 20,
          fontWeight: 600,
          lineHeight: 1.4,
          color: 'var(--foreground)'
        }}>
            Em qual conta deseja receber?
          </h1>

          <div style={{
          display: 'flex',
          flexDirection: 'column',
          gap: 16
        }}>
            <div>
              <RCSelectTrigger label="Forma de recebimento" placeholder="Selecione a forma de recebimento" active={metodoAberto} hasError={!!erros.tipoConta} onClick={() => setMetodoAberto(true)} value={tipoConta ? <><RCIcon name={tipoConta} size={20} /><span style={{
                overflow: 'hidden',
                textOverflow: 'ellipsis'
              }}>{RC_METODO_LABEL[tipoConta]}</span></> : null} />
              <RCErro>{erros.tipoConta}</RCErro>
            </div>

            {isPix ? <>
                <div>
                  {tipoChaveTravado ? <RCField label="Tipo de chave" readOnly value={RC_PIX_LABEL[pixTipo] || ''} onFocusChange={onFocusChange} /> : <RCSelectTrigger label="Tipo de chave" placeholder="Selecione o tipo de chave" active={tipoChaveAberto} hasError={!!erros.tipoChave} onClick={() => setTipoChaveAberto(true)} value={RC_PIX_LABEL[pixTipo] || null} />}
                  <RCErro>{erros.tipoChave}</RCErro>
                </div>
                <RCField label={copyChave.label} hint={copyChave.hint} error={erros.chavePix} placeholder={chaveTravada ? '' : copyChave.placeholder} inputMode={copyChave.inputMode} readOnly={chaveTravada} value={pixChave} onChange={v => setPixChave(rcMaskPixKey(pixTipo, v))} onBlur={() => sair('pixChave')} onFocusChange={onFocusChange} />
              </> : <>
                <div>
                  <RCSelectTrigger label="Banco" placeholder="Selecione o banco" active={bancoAberto} hasError={!!erros.banco} onClick={() => setBancoAberto(true)} value={bancoSel ? <><RCBadge code={bancoSel.code} tint={bancoSel.tint} small /><span style={{
                  overflow: 'hidden',
                  textOverflow: 'ellipsis'
                }}>{bancoSel.name}</span></> : null} />
                  <RCErro>{erros.banco}</RCErro>
                </div>
                <RCField label="Agência" placeholder="0000" inputMode="numeric" maxLength={4} readOnly={!!agenciaUnica} hint={agenciaUnica ? `No ${agenciaUnica} a agência é sempre 0001. Já preenchemos para você.` : 'Informe os quatro primeiros dígitos da agência, incluindo os zeros à esquerda, ex: 0001.'} error={agenciaUnica ? undefined : erros.agencia} value={agencia} onChange={v => setAgenciaDigitada(rcDigitos(v))} onBlur={() => sair('agencia')} onFocusChange={onFocusChange} />
                <RCField label="Conta com dígito" placeholder="Informe a conta com o dígito" maxLength={13} inputMode={contaAceitaX ? 'text' : 'numeric'} hint={contaAceitaX ? 'Informe a conta com o dígito (último número ou X). A conta deve estar vinculada ao CPF utilizado na simulação.' : 'Informe a conta com o dígito (último número). A conta deve estar vinculada ao CPF utilizado na simulação.'} error={erros.conta} value={conta} onChange={v => {
              const c = rcLimparConta(v);
              editarConta(banco, c);
              setConta(c);
            }} onBlur={() => sair('conta')} onFocusChange={onFocusChange} />
                {tipoIdentificado && <p style={{
              margin: 0,
              padding: '0 4px',
              fontSize: 14,
              lineHeight: 1.45,
              color: 'var(--muted-foreground)'
            }}>
                    {RC_METODO_LABEL[tipoConta]}, identificada automaticamente pelo número da sua conta. Não é isso?{' '}
                    <button type="button" onClick={() => setMetodoAberto(true)} style={{
                all: 'unset',
                cursor: 'pointer',
                fontWeight: 600,
                color: 'var(--foreground)',
                textDecoration: 'underline',
                textUnderlineOffset: 2
              }}>Trocar</button>
                  </p>}
              </>}
          </div>
          {}
          <div aria-hidden="true" style={{
          height: foco ? 280 : 96,
          flexShrink: 0
        }} />
        </div>
      </div>

      {}
      <div style={{
      padding: '8px 16px 16px',
      flexShrink: 0,
      background: 'var(--background)'
    }}>
        <button type="button" onMouseDown={e => e.preventDefault()} onClick={continuar} style={{
        width: '100%',
        height: 56,
        borderRadius: 999,
        border: 0,
        cursor: 'pointer',
        background: 'var(--tenant-button)',
        color: 'var(--tenant-button-foreground)',
        fontFamily: 'inherit',
        fontSize: 15,
        fontWeight: 600,
        letterSpacing: '-0.01em',
        boxShadow: '0 10px 15px -3px rgb(0 0 0 / .1), 0 4px 6px -4px rgb(0 0 0 / .1)'
      }}>Continuar</button>
      </div>

      {}
      <RCSheet open={metodoAberto} title="Forma de recebimento" onClose={() => setMetodoAberto(false)} footer={metodos.some(m => m !== 'pix') ? <RCNotaContaSalario /> : null}>
        <ul style={{
        margin: 0,
        padding: 0,
        listStyle: 'none',
        display: 'flex',
        flexDirection: 'column',
        gap: 12
      }}>
          {metodos.map(m => <RCOptionRow key={m} selected={tipoConta === m} label={RC_METODO_LABEL[m]} leading={<RCMetodoTile metodo={m} selected={tipoConta === m} />} onClick={() => {
          setTipoConta(m);
          setMetodoAberto(false);
        }} />)}
        </ul>
      </RCSheet>

      {}
      {!tipoChaveTravado && <RCSheet open={tipoChaveAberto} title="Tipo de chave PIX" onClose={() => setTipoChaveAberto(false)}>
          <ul style={{
        margin: 0,
        padding: 0,
        listStyle: 'none',
        display: 'flex',
        flexDirection: 'column',
        gap: 12
      }}>
            {pixTipos.map(t => <RCOptionRow key={t} selected={pixTipo === t} label={RC_PIX_LABEL[t]} onClick={() => {
          setPixTipo(t);
          setTocados(x => ({
            ...x,
            pixChave: false
          }));
          setPixChave(t === 'cpf' && cpf ? rcMaskCPF(cpf) : '');
          setTipoChaveAberto(false);
        }} />)}
          </ul>
        </RCSheet>}

      <RCBancoSheet open={bancoAberto} selected={banco} onClose={() => setBancoAberto(false)} onPick={code => {
      editarConta(code, conta);
      setBanco(code);
      setBancoAberto(false);
    }} />

      {}
      {confirmacao && <div role="dialog" aria-modal="true" aria-label="Confirme seus dados bancários" onClick={() => !enviando && setConfirmacao(false)} style={{
      position: 'absolute',
      inset: 0,
      zIndex: 45,
      background: 'rgba(0,0,0,.5)',
      display: 'flex',
      flexDirection: 'column',
      justifyContent: 'flex-end',
      animation: 'rc-overlay-in .2s ease-out'
    }}>
          <div onClick={e => e.stopPropagation()} style={{
        background: 'var(--popover)',
        borderTopLeftRadius: 24,
        borderTopRightRadius: 24,
        maxHeight: '90%',
        display: 'flex',
        flexDirection: 'column',
        overflow: 'hidden',
        animation: 'rc-sheet-in .3s cubic-bezier(.32,.72,0,1)'
      }}>
            <div style={{
          padding: '10px 0 4px',
          display: 'flex',
          justifyContent: 'center'
        }}>
              <span style={{
            width: 36,
            height: 4,
            borderRadius: 999,
            background: 'var(--border)'
          }} />
            </div>
            <div style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: 12,
          padding: '4px 20px 12px'
        }}>
              <div style={{
            minWidth: 0
          }}>
                <h2 style={{
              margin: 0,
              fontSize: 17,
              fontWeight: 700,
              letterSpacing: '-0.02em',
              color: 'var(--foreground)'
            }}>Confirme seus dados bancários</h2>
                <p style={{
              margin: '2px 0 0',
              fontSize: 14,
              lineHeight: 1.4,
              color: 'var(--muted-foreground)'
            }}>
                  A conta informada deve estar vinculada ao CPF utilizado na simulação.
                </p>
              </div>
              <button type="button" aria-label="Fechar" onClick={() => !enviando && setConfirmacao(false)} style={{
            width: 32,
            height: 32,
            borderRadius: 999,
            border: 0,
            background: 'var(--muted)',
            color: 'var(--foreground)',
            display: 'grid',
            placeItems: 'center',
            cursor: 'pointer',
            flexShrink: 0
          }}><RCIcon name="x" size={16} sw={2.4} /></button>
            </div>
            <div style={{
          padding: '16px 24px'
        }}>
              <div style={{
            border: '1px solid var(--border)',
            borderRadius: 8
          }}>
                {linhas.map(([label, valor], i) => <div key={label} style={{
              display: 'flex',
              justifyContent: 'space-between',
              gap: 12,
              padding: '12px 16px',
              borderTop: i ? '1px solid var(--border)' : 0
            }}>
                    <span style={{
                fontSize: 14,
                color: 'var(--muted-foreground)'
              }}>{label}</span>
                    <span style={{
                maxWidth: '60%',
                textAlign: 'right',
                fontSize: 14,
                fontWeight: 500,
                color: 'var(--foreground)',
                wordBreak: label === 'Chave PIX' ? 'break-all' : 'normal'
              }}>{valor}</span>
                  </div>)}
              </div>
            </div>
            <div style={{
          background: 'var(--background)',
          padding: '12px 24px 20px',
          display: 'flex',
          flexDirection: 'column',
          gap: 12
        }}>
              <button type="button" disabled={enviando} onClick={confirmar} style={{
            width: '100%',
            height: 48,
            borderRadius: 999,
            border: 0,
            cursor: enviando ? 'default' : 'pointer',
            display: 'inline-flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: 8,
            background: enviando ? 'var(--muted)' : 'var(--tenant-button)',
            color: enviando ? 'var(--muted-foreground)' : 'var(--tenant-button-foreground)',
            fontFamily: 'inherit',
            fontSize: 15,
            fontWeight: 600,
            letterSpacing: '-0.01em',
            boxShadow: enviando ? 'none' : '0 10px 15px -3px rgb(0 0 0 / .1), 0 4px 6px -4px rgb(0 0 0 / .1)'
          }}>
                {enviando && <RCIcon name="loader" size={16} sw={2} />}
                Confirmar e continuar
              </button>
              <button type="button" disabled={enviando} onClick={() => setConfirmacao(false)} style={{
            all: 'unset',
            cursor: enviando ? 'default' : 'pointer',
            height: 44,
            textAlign: 'center',
            fontSize: 14,
            fontWeight: 500,
            color: 'var(--muted-foreground)',
            textDecoration: 'underline',
            textUnderlineOffset: 4,
            opacity: enviando ? 0.5 : 1
          }}>Corrigir dados</button>
            </div>
          </div>
        </div>}

      <style>{`
        @keyframes rc-overlay-in { from { opacity: 0; } to { opacity: 1; } }
        @keyframes rc-sheet-in { from { transform: translateY(100%); } to { transform: translateY(0); } }
        @keyframes rc-spin { to { transform: rotate(360deg); } }
      `}</style>
    </div>;
}
window.EmQualContaScreen = EmQualContaScreen;