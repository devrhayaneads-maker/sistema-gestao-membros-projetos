'use client';

import { useRouter } from 'next/navigation';
import { useState } from 'react';
import Botao from './Botao';
import DialogoConfirmacao from './DialogoConfirmacao';
import { useNotificacao } from './Notificacoes';

// Botão "Excluir" com confirmação. Depois de excluir, avisa o sucesso e volta para a listagem.
//   excluir: função assíncrona que chama a API
//   destino: página aberta após a exclusão
export default function BotaoExcluir({ titulo, descricao, excluir, mensagemDeSucesso, destino }) {
  const [confirmando, setConfirmando] = useState(false);
  const router = useRouter();
  const notificar = useNotificacao();

  async function confirmar() {
    await excluir();
    notificar(mensagemDeSucesso);
    router.push(destino);
  }

  return (
    <>
      <Botao variante="perigo" onClick={() => setConfirmando(true)}>
        Excluir
      </Botao>

      <DialogoConfirmacao
        aberto={confirmando}
        titulo={titulo}
        descricao={descricao}
        rotuloConfirmar="Excluir"
        aoConfirmar={confirmar}
        aoFechar={() => setConfirmando(false)}
      />
    </>
  );
}
