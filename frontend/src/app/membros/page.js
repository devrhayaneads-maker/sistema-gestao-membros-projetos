'use client';

import ListaMembros from '@/components/membros/ListaMembros';
import BarraFiltros from '@/components/ui/BarraFiltros';
import Botao from '@/components/ui/Botao';
import CabecalhoPagina from '@/components/ui/CabecalhoPagina';
import Consulta from '@/components/ui/Consulta';
import EstadoVazio from '@/components/ui/EstadoVazio';
import { useLista } from '@/hooks/useLista';
import { STATUS_MEMBRO } from '@/lib/constantes';
import { listarMembros } from '@/services/membros';

export default function PaginaMembros() {
  const { consulta, filtros } = useLista(listarMembros);

  function exibir(membros) {
    if (membros.length > 0) {
      return <ListaMembros membros={membros} />;
    }

    if (filtros.ativos) {
      return (
        <EstadoVazio
          titulo="Nenhum membro encontrado"
          descricao="Nenhum membro corresponde à busca e ao status selecionados."
        >
          <Botao onClick={filtros.limpar}>Limpar filtros</Botao>
        </EstadoVazio>
      );
    }

    return (
      <EstadoVazio
        icone="membros"
        titulo="Nenhum membro cadastrado"
        descricao="Cadastre os membros da equipe para poder defini-los como responsáveis por projetos."
      >
        <Botao href="/membros/novo" variante="primario" icone="mais">
          Novo membro
        </Botao>
      </EstadoVazio>
    );
  }

  return (
    <>
      <CabecalhoPagina
        titulo="Membros"
        descricao="Pessoas da equipe e a quantidade de projetos pelos quais cada uma é responsável."
      >
        <Botao href="/membros/novo" variante="primario" icone="mais">
          Novo membro
        </Botao>
      </CabecalhoPagina>

      <BarraFiltros
        filtros={filtros}
        rotuloBusca="Buscar por nome, e-mail ou cargo"
        status={STATUS_MEMBRO}
      />

      <Consulta consulta={consulta}>{exibir}</Consulta>
    </>
  );
}
