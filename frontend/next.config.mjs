/** @type {import('next').NextConfig} */
const nextConfig = {
  // Esconde o selo do Next.js que aparece no canto da tela durante o desenvolvimento.
  devIndicators: false,

  // O "next dev" cria por padrão um arquivo de instruções para ferramentas externas
  // na raiz do projeto. As duas opções abaixo desativam esse comportamento.
  agentRules: false,
  experimental: {
    agentUpgrade: false,
  },
};

export default nextConfig;
