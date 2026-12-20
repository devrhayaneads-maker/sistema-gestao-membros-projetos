'use client';

import Campo from '@/components/ui/Campo';
import Formulario from '@/components/ui/Formulario';
import { useFormulario } from '@/hooks/useFormulario';
import { STATUS_MEMBRO, paraOpcoes } from '@/lib/constantes';
import { validarMembro } from '@/lib/validacoes';

const MEMBRO_NOVO = { nome: '', email: '', cargo: '', status: 'ativo' };

// Formulário de membro, usado no cadastro e na edição.
//   membro: dados atuais (somente na edição)
//   aoSalvar: função assíncrona que envia os dados para a API
export default function FormularioMembro({ membro, aoSalvar, hrefCancelar }) {
  const formulario = useFormulario({
    valoresIniciais: membro
      ? { nome: membro.nome, email: membro.email, cargo: membro.cargo, status: membro.status }
      : MEMBRO_NOVO,
    validar: validarMembro,
    aoEnviar: aoSalvar,
  });

  return (
    <Formulario
      formulario={formulario}
      rotuloSalvar={membro ? 'Salvar alterações' : 'Cadastrar membro'}
      hrefCancelar={hrefCancelar}
    >
      <Campo rotulo="Nome completo" autoComplete="off" {...formulario.campo('nome')} />
      <Campo rotulo="E-mail" type="email" autoComplete="off" {...formulario.campo('email')} />
      <Campo rotulo="Cargo ou função" autoComplete="off" {...formulario.campo('cargo')} />

      <Campo rotulo="Status" como="select" {...formulario.campo('status')}>
        {paraOpcoes(STATUS_MEMBRO).map(({ valor, rotulo }) => (
          <option key={valor} value={valor}>
            {rotulo}
          </option>
        ))}
      </Campo>
    </Formulario>
  );
}
