'use client';

import Aviso from '@/components/ui/Aviso';
import Botao from '@/components/ui/Botao';

// Exibida pelo Next.js quando uma página falha de forma inesperada ao ser renderizada.
export default function ErroInesperado({ retry }) {
  return (
    <Aviso mensagem="Algo deu errado ao exibir esta página.">
      <Botao onClick={() => retry()}>Tentar novamente</Botao>
    </Aviso>
  );
}
