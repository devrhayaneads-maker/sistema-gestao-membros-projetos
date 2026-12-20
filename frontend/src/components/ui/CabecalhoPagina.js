import Link from 'next/link';
import estilos from './CabecalhoPagina.module.css';
import Icone from './Icone';

// "simbolo" é um elemento opcional exibido antes do título, como as iniciais do membro.
export default function CabecalhoPagina({ titulo, descricao, voltar, simbolo, children }) {
  return (
    <header className={estilos.cabecalho}>
      {voltar && (
        <Link href={voltar.href} className={estilos.voltar}>
          <Icone nome="voltar" tamanho={16} />
          {voltar.rotulo}
        </Link>
      )}

      <div className={estilos.linha}>
        <div className={estilos.identificacao}>
          {simbolo}
          <div className={estilos.titulo}>
            <h1>{titulo}</h1>
            {descricao && <p className={estilos.descricao}>{descricao}</p>}
          </div>
        </div>
        {children && <div className={estilos.acoes}>{children}</div>}
      </div>
    </header>
  );
}
