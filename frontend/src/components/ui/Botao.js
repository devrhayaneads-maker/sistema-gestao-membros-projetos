import Link from 'next/link';
import estilos from './Botao.module.css';
import Icone from './Icone';

// Quando recebe "href", vira um link de navegação com a mesma aparência.
// Variantes: primario, secundario, perigo e, para fundos roxos, claro e vazado.
export default function Botao({ variante = 'secundario', icone, href, children, ...propriedades }) {
  const classes = `${estilos.botao} ${estilos[variante]}`;
  const conteudo = (
    <>
      {icone && <Icone nome={icone} tamanho={18} />}
      {children}
    </>
  );

  if (href) {
    return (
      <Link href={href} className={classes} {...propriedades}>
        {conteudo}
      </Link>
    );
  }

  return (
    <button type="button" className={classes} {...propriedades}>
      {conteudo}
    </button>
  );
}
