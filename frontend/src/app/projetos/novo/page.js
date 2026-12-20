'use client';

import { useRouter } from 'next/navigation';
import FormularioProjeto from '@/components/projetos/FormularioProjeto';
import Botao from '@/components/ui/Botao';
import CabecalhoPagina from '@/components/ui/CabecalhoPagina';
import Consulta from '@/components/ui/Consulta';
import EstadoVazio from '@/components/ui/EstadoVazio';
import { useNotificacao } from '@/components/ui/Notificacoes';
import { useConsulta } from '@/hooks/useConsulta';
import { listarMembros } from '@/services/membros';
import { criarProjeto } from '@/services/projetos';

// Os membros são necessários para a escolha do responsável.
const carregarMembros = () => listarMembros();

export default function PaginaNovoProjeto() {
  const router = useRouter();
  const notificar = useNotificacao();
  const consulta = useConsulta(carregarMembros);

  async function salvar(valores) {
    const projeto = await criarProjeto(valores);
    notificar('Projeto cadastrado.');
    router.push(`/projetos/${projeto.id}`);
  }

  return (
    <>
      <CabecalhoPagina
        titulo="Novo projeto"
        voltar={{ href: '/projetos', rotulo: 'Voltar para projetos' }}
      />

      <Consulta consulta={consulta}>
        {(membros) =>
          membros.length > 0 ? (
            <FormularioProjeto membros={membros} aoSalvar={salvar} hrefCancelar="/projetos" />
          ) : (
            <EstadoVazio
              titulo="Cadastre um membro primeiro"
              descricao="Todo projeto precisa de um membro responsável, e ainda não há membros cadastrados."
            >
              <Botao href="/membros/novo" variante="primario">
                Novo membro
              </Botao>
            </EstadoVazio>
          )
        }
      </Consulta>
    </>
  );
}
