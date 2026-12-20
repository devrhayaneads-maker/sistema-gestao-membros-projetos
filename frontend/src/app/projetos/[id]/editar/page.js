'use client';

import { useParams, useRouter } from 'next/navigation';
import { useCallback } from 'react';
import FormularioProjeto from '@/components/projetos/FormularioProjeto';
import CabecalhoPagina from '@/components/ui/CabecalhoPagina';
import Consulta from '@/components/ui/Consulta';
import { useNotificacao } from '@/components/ui/Notificacoes';
import { useConsulta } from '@/hooks/useConsulta';
import { listarMembros } from '@/services/membros';
import { atualizarProjeto, buscarProjeto } from '@/services/projetos';

export default function PaginaEditarProjeto() {
  const { id } = useParams();
  const router = useRouter();
  const notificar = useNotificacao();

  // Busca o projeto e a lista de membros (para a escolha do responsável) ao mesmo tempo.
  const consultar = useCallback(() => Promise.all([buscarProjeto(id), listarMembros()]), [id]);
  const consulta = useConsulta(consultar);

  async function salvar(valores) {
    await atualizarProjeto(id, valores);
    notificar('Alterações salvas.');
    router.push(`/projetos/${id}`);
  }

  return (
    <>
      <CabecalhoPagina
        titulo="Editar projeto"
        voltar={{ href: `/projetos/${id}`, rotulo: 'Voltar para o projeto' }}
      />

      <Consulta consulta={consulta} voltar={{ href: '/projetos', rotulo: 'Voltar para projetos' }}>
        {([projeto, membros]) => (
          <FormularioProjeto
            projeto={projeto}
            membros={membros}
            aoSalvar={salvar}
            hrefCancelar={`/projetos/${id}`}
          />
        )}
      </Consulta>
    </>
  );
}
