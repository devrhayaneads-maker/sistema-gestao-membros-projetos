'use client';

import ListaProjetos from '@/components/projetos/ListaProjetos';
import BarraFiltros from '@/components/ui/BarraFiltros';
import Botao from '@/components/ui/Botao';
import CabecalhoPagina from '@/components/ui/CabecalhoPagina';
import Consulta from '@/components/ui/Consulta';
import EstadoVazio from '@/components/ui/EstadoVazio';
import { useLista } from '@/hooks/useLista';
import { STATUS_PROJETO } from '@/lib/constantes';
import { listarProjetos } from '@/services/projetos';

export default function PaginaProjetos() {
  const { consulta, filtros } = useLista(listarProjetos);

  function exibir(projetos) {
    if (projetos.length > 0) {
      return <ListaProjetos projetos={projetos} />;
    }

    if (filtros.ativos) {
      return (
        <EstadoVazio
          titulo="Nenhum projeto encontrado"
          descricao="Nenhum projeto corresponde à busca e ao status selecionados."
        >
          <Botao onClick={filtros.limpar}>Limpar filtros</Botao>
        </EstadoVazio>
      );
    }

    return (
      <EstadoVazio
        icone="projetos"
        titulo="Nenhum projeto cadastrado"
        descricao="Cadastre o primeiro projeto e escolha o membro responsável por ele."
      >
        <Botao href="/projetos/novo" variante="primario" icone="mais">
          Novo projeto
        </Botao>
      </EstadoVazio>
    );
  }

  return (
    <>
      <CabecalhoPagina
        titulo="Projetos"
        descricao="Projetos da Proton, com a situação, o período e o membro responsável por cada um."
      >
        <Botao href="/projetos/novo" variante="primario" icone="mais">
          Novo projeto
        </Botao>
      </CabecalhoPagina>

      <BarraFiltros
        filtros={filtros}
        rotuloBusca="Buscar por projeto, descrição ou responsável"
        status={STATUS_PROJETO}
      />

      <Consulta consulta={consulta}>{exibir}</Consulta>
    </>
  );
}
