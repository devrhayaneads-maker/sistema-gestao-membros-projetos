import Link from 'next/link';
import Avatar from './Avatar';
import estilos from './Pessoa.module.css';

export default function Pessoa({ membro, detalhe }) {
  return (
    <span className={estilos.pessoa}>
      <Avatar nome={membro.nome} />
      <span className={estilos.texto}>
        <Link href={`/membros/${membro.id}`} className="link-titulo">
          {membro.nome}
        </Link>
        {detalhe && <span className={estilos.detalhe}>{detalhe}</span>}
      </span>
    </span>
  );
}
