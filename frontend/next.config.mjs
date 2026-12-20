/** @type {import('next').NextConfig} */
const nextConfig = {
  // O "next dev" cria por padrão um arquivo de instruções para ferramentas externas
  // na raiz do projeto. As duas opções abaixo desativam esse comportamento.
  agentRules: false,
  experimental: {
    agentUpgrade: false,
  },
};

export default nextConfig;
