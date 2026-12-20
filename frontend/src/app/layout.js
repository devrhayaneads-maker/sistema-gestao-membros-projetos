import { Poppins } from 'next/font/google';
import Navegacao from '@/components/layout/Navegacao';
import { ProvedorNotificacoes } from '@/components/ui/Notificacoes';
import './globals.css';
import estilos from './layout.module.css';

// Poppins é a tipografia oficial da Proton para títulos e textos.
const poppins = Poppins({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--fonte-poppins',
});

export const metadata = {
  title: {
    default: 'Proton | Gestão de membros e projetos',
    template: '%s | Proton',
  },
  description: 'Aplicação interna da Proton para organizar membros, projetos e responsáveis.',
};

export default function LayoutRaiz({ children }) {
  return (
    <html lang="pt-BR" className={poppins.variable}>
      <body>
        <ProvedorNotificacoes>
          <div className={estilos.aplicacao}>
            <Navegacao />
            <main className={`pilha ${estilos.conteudo}`}>{children}</main>
          </div>
        </ProvedorNotificacoes>
      </body>
    </html>
  );
}
