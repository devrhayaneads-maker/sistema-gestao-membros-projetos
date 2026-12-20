import { Bricolage_Grotesque, Instrument_Sans } from 'next/font/google';
import Navegacao from '@/components/layout/Navegacao';
import { ProvedorNotificacoes } from '@/components/ui/Notificacoes';
import './globals.css';
import estilos from './layout.module.css';

const fonteTitulo = Bricolage_Grotesque({ subsets: ['latin'], variable: '--fonte-bricolage' });
const fonteTexto = Instrument_Sans({ subsets: ['latin'], variable: '--fonte-instrument' });

export const metadata = {
  title: {
    default: 'Proton | Gestão de membros e projetos',
    template: '%s | Proton',
  },
  description: 'Aplicação interna da Proton para organizar membros, projetos e responsáveis.',
};

// Layout compartilhado por todas as páginas: menu de navegação + área de conteúdo.
export default function LayoutRaiz({ children }) {
  return (
    <html lang="pt-BR" className={`${fonteTitulo.variable} ${fonteTexto.variable}`}>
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
