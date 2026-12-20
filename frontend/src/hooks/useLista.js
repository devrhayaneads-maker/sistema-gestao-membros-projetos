'use client';

import { useCallback, useEffect, useState } from 'react';
import { useConsulta } from './useConsulta';

// Devolve o valor somente depois que ele para de mudar por alguns instantes.
// Evita chamar a API a cada letra digitada no campo de busca.
function useValorAtrasado(valor, atraso = 300) {
  const [valorAtrasado, setValorAtrasado] = useState(valor);

  useEffect(() => {
    const temporizador = setTimeout(() => setValorAtrasado(valor), atraso);
    return () => clearTimeout(temporizador);
  }, [valor, atraso]);

  return valorAtrasado;
}

// Estado comum das páginas de listagem: filtros (busca e status) + consulta à API.
// "listar" é a função do serviço que recebe os filtros, como listarMembros.
export function useLista(listar) {
  const [busca, setBusca] = useState('');
  const [status, setStatus] = useState('');
  const buscaAplicada = useValorAtrasado(busca.trim());

  const consultar = useCallback(
    () => listar({ busca: buscaAplicada, status }),
    [listar, buscaAplicada, status],
  );
  const consulta = useConsulta(consultar);

  const filtros = {
    busca,
    status,
    alterarBusca: setBusca,
    alterarStatus: setStatus,
    ativos: Boolean(buscaAplicada || status),
    limpar: () => {
      setBusca('');
      setStatus('');
    },
  };

  return { consulta, filtros };
}
