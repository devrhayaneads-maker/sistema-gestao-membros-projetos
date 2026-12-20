'use client';

import { createContext, useCallback, useContext, useEffect, useState } from 'react';
import estilos from './Notificacoes.module.css';

const TEMPO_DE_EXIBICAO = 5000;

const ContextoDeNotificacao = createContext(() => {});

// Disponibiliza para toda a aplicação a função que exibe um aviso de sucesso.
// Como fica no layout raiz, o aviso continua visível ao trocar de página
// (por exemplo, depois de salvar um cadastro e ser redirecionado).
export function ProvedorNotificacoes({ children }) {
  const [notificacao, setNotificacao] = useState(null);

  const notificar = useCallback((mensagem) => {
    setNotificacao({ id: Date.now(), mensagem });
  }, []);

  // O aviso some sozinho depois de alguns segundos.
  useEffect(() => {
    if (!notificacao) {
      return undefined;
    }
    const temporizador = setTimeout(() => setNotificacao(null), TEMPO_DE_EXIBICAO);
    return () => clearTimeout(temporizador);
  }, [notificacao]);

  return (
    <ContextoDeNotificacao.Provider value={notificar}>
      {children}

      <div className={estilos.regiao} role="status">
        {notificacao && (
          <p key={notificacao.id} className={estilos.notificacao}>
            <span className={estilos.icone} aria-hidden="true">
              ✓
            </span>
            {notificacao.mensagem}
            <button
              type="button"
              className={estilos.fechar}
              onClick={() => setNotificacao(null)}
              aria-label="Fechar aviso"
            >
              ×
            </button>
          </p>
        )}
      </div>
    </ContextoDeNotificacao.Provider>
  );
}

// Uso: const notificar = useNotificacao(); notificar('Membro cadastrado.');
export function useNotificacao() {
  return useContext(ContextoDeNotificacao);
}
