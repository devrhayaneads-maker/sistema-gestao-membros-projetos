'use client';

import { useRouter } from 'next/navigation';
import FormularioMembro from '@/components/membros/FormularioMembro';
import CabecalhoPagina from '@/components/ui/CabecalhoPagina';
import { useNotificacao } from '@/components/ui/Notificacoes';
import { criarMembro } from '@/services/membros';

export default function PaginaNovoMembro() {
  const router = useRouter();
  const notificar = useNotificacao();

  async function salvar(valores) {
    const membro = await criarMembro(valores);
    notificar('Membro cadastrado.');
    router.push(`/membros/${membro.id}`);
  }

  return (
    <>
      <CabecalhoPagina
        titulo="Novo membro"
        voltar={{ href: '/membros', rotulo: 'Voltar para membros' }}
      />
      <FormularioMembro aoSalvar={salvar} hrefCancelar="/membros" />
    </>
  );
}
