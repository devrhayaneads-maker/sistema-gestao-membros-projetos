'use client';

import { useParams, useRouter } from 'next/navigation';
import { useCallback } from 'react';
import FormularioMembro from '@/components/membros/FormularioMembro';
import CabecalhoPagina from '@/components/ui/CabecalhoPagina';
import Consulta from '@/components/ui/Consulta';
import { useNotificacao } from '@/components/ui/Notificacoes';
import { useConsulta } from '@/hooks/useConsulta';
import { atualizarMembro, buscarMembro } from '@/services/membros';

export default function PaginaEditarMembro() {
  const { id } = useParams();
  const router = useRouter();
  const notificar = useNotificacao();

  const consultar = useCallback(() => buscarMembro(id), [id]);
  const consulta = useConsulta(consultar);

  async function salvar(valores) {
    await atualizarMembro(id, valores);
    notificar('Alterações salvas.');
    router.push(`/membros/${id}`);
  }

  return (
    <>
      <CabecalhoPagina
        titulo="Editar membro"
        voltar={{ href: `/membros/${id}`, rotulo: 'Voltar para o membro' }}
      />

      <Consulta consulta={consulta} voltar={{ href: '/membros', rotulo: 'Voltar para membros' }}>
        {(membro) => (
          <FormularioMembro membro={membro} aoSalvar={salvar} hrefCancelar={`/membros/${id}`} />
        )}
      </Consulta>
    </>
  );
}
