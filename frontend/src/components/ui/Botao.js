import Link from 'next/link';
import estilos from './Botao.module.css';

// Botão padrão da aplicação. Variantes: "primario", "secundario" e "perigo".
// Quando recebe "href", vira um link de navegação com a mesma aparência.
export default function Botao({ variante = 'secundario', href, children, ...propriedades }) {
  const classes = `${estilos.botao} ${estilos[variante]}`;

  if (href) {
    return (
      <Link href={href} className={classes} {...propriedades}>
        {children}
      </Link>
    );
  }

  return (
    <button type="button" className={classes} {...propriedades}>
      {children}
    </button>
  );
}
