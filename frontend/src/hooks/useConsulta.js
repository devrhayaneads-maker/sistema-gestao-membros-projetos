'use client';

import { useEffect, useState } from 'react';

const SEM_RESPOSTA = { dados: null, erro: null, consultar: null, tentativa: 0 };

// Busca dados na API e informa o estado da consulta: carregando, erro ou dados.
//
// "consultar" é uma função que devolve uma Promise com os dados. A busca é refeita
// sempre que essa função muda; por isso as páginas a criam com useCallback, indicando
// os valores dos quais ela depende (o id da URL, os filtros etc.).
export function useConsulta(consultar) {
  const [tentativa, setTentativa] = useState(0);
  const [resposta, setResposta] = useState(SEM_RESPOSTA);

  useEffect(() => {
    // Se uma nova busca começar antes desta terminar, a resposta antiga é ignorada.
    let ativa = true;

    const guardar = (resultado) => {
      if (ativa) {
        // Junto do resultado fica registrado qual consulta o produziu.
        setResposta({ ...resultado, consultar, tentativa });
      }
    };

    consultar()
      .then((dados) => guardar({ dados, erro: null }))
      .catch((erro) => guardar({ dados: null, erro }));

    return () => {
      ativa = false;
    };
  }, [consultar, tentativa]);

  // Enquanto a resposta guardada não for a da consulta atual, a busca está em andamento.
  const carregando = resposta.consultar !== consultar || resposta.tentativa !== tentativa;

  return {
    dados: resposta.dados,
    erro: carregando ? null : resposta.erro,
    carregando,
    recarregar: () => setTentativa((numero) => numero + 1),
  };
}
