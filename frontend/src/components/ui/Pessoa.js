import Link from 'next/link';
import { iniciais } from '@/lib/formatadores';
import estilos from './Pessoa.module.css';

// Identifica um membro: círculo com as iniciais + nome (link para os detalhes).
// "detalhe" é um texto secundário opcional, como o e-mail ou o cargo.
export default function Pessoa({ membro, detalhe }) {
  return (
    <span className={estilos.pessoa}>
      <span className={estilos.avatar} aria-hidden="true">
        {iniciais(membro.nome)}
      </span>
      <span className={estilos.texto}>
        <Link href={`/membros/${membro.id}`} className={estilos.nome}>
          {membro.nome}
        </Link>
        {detalhe && <span className={estilos.detalhe}>{detalhe}</span>}
      </span>
    </span>
  );
}
