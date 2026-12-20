'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import Circuito from './Circuito';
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

export default function Navegacao() {
  const caminhoAtual = usePathname();

  return (
    <header className={estilos.barra}>
      <div className={estilos.marca}>
        <Link href="/" className={estilos.cartaoDoLogo} aria-label="Proton: ir para o início">
          <Logo className={estilos.logo} />
        </Link>
        <p className={estilos.descricao}>Gestão de membros e projetos</p>
      </div>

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

      <Circuito className={estilos.circuito} />
    </header>
  );
}
