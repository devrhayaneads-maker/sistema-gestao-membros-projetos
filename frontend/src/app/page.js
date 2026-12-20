'use client';

import Destaque from '@/components/inicio/Destaque';
import QuadroResponsaveis from '@/components/inicio/QuadroResponsaveis';
import Botao from '@/components/ui/Botao';
import Consulta from '@/components/ui/Consulta';
import EstadoVazio from '@/components/ui/EstadoVazio';
import { useConsulta } from '@/hooks/useConsulta';
import { STATUS_PROJETO_ABERTO } from '@/lib/constantes';
import { plural } from '@/lib/formatadores';
import { listarMembros } from '@/services/membros';
import { listarProjetos } from '@/services/projetos';

// Definida fora do componente para ser a mesma função em todas as renderizações.
const carregarVisaoGeral = () => Promise.all([listarMembros(), listarProjetos()]);

function resumir(membros, projetos) {
  const ativos = membros.filter((membro) => membro.status === 'ativo').length;
  const abertos = projetos.filter((projeto) => STATUS_PROJETO_ABERTO.includes(projeto.status));

  const equipe = plural(ativos, 'membro ativo', 'membros ativos');
  const trabalho =
    abertos.length === 0
      ? 'nenhum projeto em aberto'
      : plural(abertos.length, 'projeto em aberto', 'projetos em aberto');

  return `${equipe}, ${trabalho}`;
}

export default function PaginaInicial() {
  const consulta = useConsulta(carregarVisaoGeral);
  const [membros, projetos] = consulta.dados ?? [[], []];
  const haMembros = membros.length > 0;

  return (
    <>
      <Destaque
        titulo={haMembros ? resumir(membros, projetos) : 'Visão geral'}
        descricao="Acompanhe a equipe da Proton e os projetos sob responsabilidade de cada membro."
      >
        <Botao href="/projetos/novo" variante="claro" icone="mais">
          Novo projeto
        </Botao>
        <Botao href="/membros/novo" variante="vazado" icone="mais">
          Novo membro
        </Botao>
      </Destaque>

      <Consulta consulta={consulta}>
        {() => {
          if (!haMembros) {
            return (
              <EstadoVazio
                icone="membros"
                titulo="Nenhum membro cadastrado"
                descricao="Comece cadastrando a equipe. Depois, crie os projetos e defina o responsável por cada um."
              />
            );
          }

          if (projetos.length === 0) {
            return (
              <EstadoVazio
                icone="projetos"
                titulo="Nenhum projeto cadastrado"
                descricao="Cadastre o primeiro projeto e escolha o membro responsável por ele."
              />
            );
          }

          return <QuadroResponsaveis membros={membros} projetos={projetos} />;
        }}
      </Consulta>
    </>
  );
}
