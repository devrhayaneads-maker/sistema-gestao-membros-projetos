'use client';

import { useParams } from 'next/navigation';
import { useCallback } from 'react';
import ListaProjetos from '@/components/projetos/ListaProjetos';
import Botao from '@/components/ui/Botao';
import BotaoExcluir from '@/components/ui/BotaoExcluir';
import CabecalhoPagina from '@/components/ui/CabecalhoPagina';
import Consulta from '@/components/ui/Consulta';
import Detalhes from '@/components/ui/Detalhes';
import EstadoVazio from '@/components/ui/EstadoVazio';
import Etiqueta from '@/components/ui/Etiqueta';
import { useConsulta } from '@/hooks/useConsulta';
import { buscarMembro, excluirMembro, listarProjetosDoMembro } from '@/services/membros';

const VOLTAR = { href: '/membros', rotulo: 'Voltar para membros' };

export default function PaginaDetalhesMembro() {
  const { id } = useParams();

  // Busca o membro e os projetos dele ao mesmo tempo.
  const consultar = useCallback(
    () => Promise.all([buscarMembro(id), listarProjetosDoMembro(id)]),
    [id],
  );
  const consulta = useConsulta(consultar);
  const membro = consulta.dados?.[0];

  return (
    <>
      <CabecalhoPagina titulo={membro?.nome ?? 'Membro'} voltar={VOLTAR}>
        {membro && (
          <>
            <Botao href={`/membros/${id}/editar`}>Editar</Botao>
            <BotaoExcluir
              titulo={`Excluir ${membro.nome}?`}
              descricao="O cadastro do membro será removido. Esta ação não pode ser desfeita."
              excluir={() => excluirMembro(id)}
              mensagemDeSucesso="Membro excluído."
              destino="/membros"
            />
          </>
        )}
      </CabecalhoPagina>

      <Consulta consulta={consulta} voltar={VOLTAR}>
        {([dadosDoMembro, projetos]) => (
          <>
            <Detalhes
              itens={[
                {
                  termo: 'E-mail',
                  valor: <a href={`mailto:${dadosDoMembro.email}`}>{dadosDoMembro.email}</a>,
                },
                { termo: 'Cargo ou função', valor: dadosDoMembro.cargo },
                { termo: 'Status', valor: <Etiqueta status={dadosDoMembro.status} /> },
              ]}
            />

            <h2>Projetos sob responsabilidade</h2>

            {projetos.length > 0 ? (
              <ListaProjetos projetos={projetos} semResponsavel />
            ) : (
              <EstadoVazio
                titulo="Nenhum projeto"
                descricao="Este membro ainda não é responsável por projetos. O responsável é definido no cadastro ou na edição de um projeto."
              >
                <Botao href="/projetos/novo">Novo projeto</Botao>
              </EstadoVazio>
            )}
          </>
        )}
      </Consulta>
    </>
  );
}
