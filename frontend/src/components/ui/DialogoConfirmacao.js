'use client';

import { useEffect, useId, useRef, useState } from 'react';
import Aviso from './Aviso';
import Botao from './Botao';
import estilos from './DialogoConfirmacao.module.css';

// Janela de confirmação para ações que não podem ser desfeitas.
// Usa o elemento <dialog> do HTML, que já cuida do foco e da tecla Esc.
// "aoConfirmar" é uma função assíncrona; se ela falhar, o erro aparece na própria janela.
export default function DialogoConfirmacao({
  aberto,
  titulo,
  descricao,
  rotuloConfirmar,
  aoConfirmar,
  aoFechar,
}) {
  const dialogo = useRef(null);
  const idDoTitulo = useId();
  const [executando, setExecutando] = useState(false);
  const [erro, setErro] = useState(null);

  // Sincroniza a propriedade "aberto" com o <dialog>, que abre e fecha por métodos.
  useEffect(() => {
    if (aberto && !dialogo.current.open) {
      dialogo.current.showModal();
    }
    if (!aberto && dialogo.current.open) {
      dialogo.current.close();
    }
  }, [aberto]);

  function fechar() {
    setErro(null);
    aoFechar();
  }

  async function confirmar() {
    setExecutando(true);
    setErro(null);
    try {
      await aoConfirmar();
    } catch (falha) {
      setErro(falha.message);
      setExecutando(false);
    }
  }

  return (
    <dialog ref={dialogo} className={estilos.dialogo} aria-labelledby={idDoTitulo} onClose={fechar}>
      <div className={estilos.conteudo}>
        <h2 id={idDoTitulo}>{titulo}</h2>
        <p>{descricao}</p>

        {erro && <Aviso mensagem={erro} />}

        <div className={estilos.acoes}>
          <Botao onClick={fechar} disabled={executando}>
            Cancelar
          </Botao>
          <Botao variante="perigo" onClick={confirmar} disabled={executando}>
            {executando ? 'Excluindo…' : rotuloConfirmar}
          </Botao>
        </div>
      </div>
    </dialog>
  );
}
