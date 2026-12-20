import Link from 'next/link';
import estilos from './CabecalhoPagina.module.css';

export default function CabecalhoPagina({ titulo, descricao, voltar, children }) {
  return (
    <header className={estilos.cabecalho}>
      {voltar && (
        <Link href={voltar.href} className={estilos.voltar}>
          {voltar.rotulo}
        </Link>
      )}

      <div className={estilos.linha}>
        <div className={estilos.titulo}>
          <h1>{titulo}</h1>
          {descricao && <p className={estilos.descricao}>{descricao}</p>}
        </div>
        {children && <div className={estilos.acoes}>{children}</div>}
      </div>
    </header>
  );
}
