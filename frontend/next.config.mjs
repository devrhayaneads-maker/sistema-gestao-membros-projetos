const emDesenvolvimento = process.env.NODE_ENV === 'development';
const origemDaApi = new URL(process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3333/api').origin;

// Content-Security-Policy: define de onde a página pode carregar scripts, estilos, imagens
// e fontes, e para onde pode enviar dados (somente a própria origem e a API).
// 'unsafe-eval' e ws: são exigidos apenas pela atualização automática do "next dev".
const politicaDeConteudo = [
  "default-src 'self'",
  `script-src 'self' 'unsafe-inline'${emDesenvolvimento ? " 'unsafe-eval'" : ''}`,
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' blob: data:",
  "font-src 'self'",
  `connect-src 'self' ${origemDaApi}${emDesenvolvimento ? ' ws:' : ''}`,
  "object-src 'none'",
  "base-uri 'self'",
  "form-action 'self'",
  "frame-ancestors 'none'",
].join('; ');

const cabecalhosDeSeguranca = [
  { key: 'Content-Security-Policy', value: politicaDeConteudo },
  // Impede que o site seja exibido dentro de outra página (clickjacking).
  { key: 'X-Frame-Options', value: 'DENY' },
  { key: 'X-Content-Type-Options', value: 'nosniff' },
  { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
  { key: 'Permissions-Policy', value: 'camera=(), microphone=(), geolocation=()' },
];

/** @type {import('next').NextConfig} */
const nextConfig = {
  // Esconde o selo do Next.js que aparece no canto da tela durante o desenvolvimento.
  devIndicators: false,

  // Não informa nas respostas qual tecnologia o servidor usa.
  poweredByHeader: false,

  headers() {
    return [{ source: '/(.*)', headers: cabecalhosDeSeguranca }];
  },

  // O "next dev" cria por padrão um arquivo de instruções para ferramentas externas
  // na raiz do projeto. As duas opções abaixo desativam esse comportamento.
  agentRules: false,
  experimental: {
    agentUpgrade: false,
  },
};

export default nextConfig;
