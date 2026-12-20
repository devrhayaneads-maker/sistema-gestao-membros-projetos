'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import Logo from './Logo';
import estilos from './Navegacao.module.css';

const LINKS = [
  { href: '/', rotulo: 'Início' },
  { href: '/membros', rotulo: 'Membros' },
  { href: '/projetos', rotulo: 'Projetos' },
];

// "/membros/3/editar" continua destacando o link "Membros".
function estaAtivo(caminhoAtual, href) {
  return href === '/' ? caminhoAtual === '/' : caminhoAtual.startsWith(href);
}

// Menu principal: barra no topo em telas pequenas e coluna lateral em telas largas.
export default function Navegacao() {
  const caminhoAtual = usePathname();

  return (
    <header className={estilos.barra}>
      <Link href="/" className={estilos.marca}>
        <Logo />
        Proton
      </Link>

      <nav aria-label="Principal">
        <ul className={estilos.lista}>
          {LINKS.map(({ href, rotulo }) => (
            <li key={href}>
              <Link
                href={href}
                className={estilos.link}
                aria-current={estaAtivo(caminhoAtual, href) ? 'page' : undefined}
              >
                {rotulo}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
}
