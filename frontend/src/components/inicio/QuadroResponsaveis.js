import Link from 'next/link';
import Etiqueta from '@/components/ui/Etiqueta';
import Pessoa from '@/components/ui/Pessoa';
import estilos from './QuadroResponsaveis.module.css';

// Quadro da página inicial: cada membro ao lado dos projetos pelos quais é responsável.
// É a visão do relacionamento entre as duas entidades do sistema.
export default function QuadroResponsaveis({ membros, projetos }) {
  const responsaveis = membros
    .map((membro) => ({
      membro,
      projetos: projetos.filter((projeto) => projeto.responsavel_id === membro.id),
    }))
    .filter((responsavel) => responsavel.projetos.length > 0);

  const ativosSemProjeto = membros.filter(
    (membro) => membro.status === 'ativo' && membro.total_projetos === 0,
  );

  return (
    <section className={estilos.quadro} aria-labelledby="titulo-do-quadro">
      <h2 id="titulo-do-quadro">Quem é responsável por quê</h2>

      <ul className={estilos.lista}>
        {responsaveis.map(({ membro, projetos: projetosDoMembro }) => (
          <li key={membro.id} className={estilos.linha}>
            <Pessoa membro={membro} detalhe={membro.cargo} />

            <ul className={estilos.projetos}>
              {projetosDoMembro.map((projeto) => (
                <li key={projeto.id} className={estilos.projeto}>
                  <Link href={`/projetos/${projeto.id}`}>{projeto.nome}</Link>
                  <Etiqueta status={projeto.status} />
                </li>
              ))}
            </ul>
          </li>
        ))}
      </ul>

      {ativosSemProjeto.length > 0 && (
        <p className={estilos.disponiveis}>
          Membros ativos sem projeto:{' '}
          {ativosSemProjeto.map((membro, indice) => (
            <span key={membro.id}>
              {indice > 0 && ', '}
              <Link href={`/membros/${membro.id}`}>{membro.nome}</Link>
            </span>
          ))}
        </p>
      )}
    </section>
  );
}
