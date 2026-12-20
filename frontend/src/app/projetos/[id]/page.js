'use client';

import { useParams } from 'next/navigation';
import { useCallback } from 'react';
import Botao from '@/components/ui/Botao';
import BotaoExcluir from '@/components/ui/BotaoExcluir';
import CabecalhoPagina from '@/components/ui/CabecalhoPagina';
import Consulta from '@/components/ui/Consulta';
import Detalhes from '@/components/ui/Detalhes';
import Etiqueta from '@/components/ui/Etiqueta';
import Pessoa from '@/components/ui/Pessoa';
import { useConsulta } from '@/hooks/useConsulta';
import { formatarData } from '@/lib/formatadores';
import { buscarProjeto, excluirProjeto } from '@/services/projetos';

const VOLTAR = { href: '/projetos', rotulo: 'Voltar para projetos' };

export default function PaginaDetalhesProjeto() {
  const { id } = useParams();

  const consultar = useCallback(() => buscarProjeto(id), [id]);
  const consulta = useConsulta(consultar);
  const projeto = consulta.dados;

  return (
    <>
      <CabecalhoPagina
        titulo={projeto?.nome ?? 'Projeto'}
        descricao={projeto?.descricao}
        voltar={VOLTAR}
      >
        {projeto && (
          <>
            <Botao href={`/projetos/${id}/editar`}>Editar</Botao>
            <BotaoExcluir
              titulo={`Excluir o projeto ${projeto.nome}?`}
              descricao="O projeto será removido. O membro responsável não é afetado. Esta ação não pode ser desfeita."
              excluir={() => excluirProjeto(id)}
              mensagemDeSucesso="Projeto excluído."
              destino="/projetos"
            />
          </>
        )}
      </CabecalhoPagina>

      <Consulta consulta={consulta} voltar={VOLTAR}>
        {(dados) => (
          <Detalhes
            itens={[
              {
                termo: 'Membro responsável',
                valor: <Pessoa membro={dados.responsavel} detalhe={dados.responsavel.cargo} />,
              },
              { termo: 'Status', valor: <Etiqueta status={dados.status} /> },
              { termo: 'Data de início', valor: formatarData(dados.data_inicio) },
              {
                termo: 'Data de término',
                valor: formatarData(dados.data_termino) || 'Não definida',
              },
            ]}
          />
        )}
      </Consulta>
    </>
  );
}
