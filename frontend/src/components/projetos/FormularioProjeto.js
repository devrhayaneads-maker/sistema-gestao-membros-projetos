'use client';

import Campo from '@/components/ui/Campo';
import Formulario, { LinhaDeCampos } from '@/components/ui/Formulario';
import { useFormulario } from '@/hooks/useFormulario';
import { STATUS_PROJETO, paraOpcoes } from '@/lib/constantes';
import { validarProjeto } from '@/lib/validacoes';

const PROJETO_NOVO = {
  nome: '',
  descricao: '',
  status: 'planejado',
  data_inicio: '',
  data_termino: '',
  responsavel_id: '',
};

// Os campos de formulário trabalham com texto; a API espera número e null.
function paraFormulario(projeto) {
  return {
    nome: projeto.nome,
    descricao: projeto.descricao,
    status: projeto.status,
    data_inicio: projeto.data_inicio,
    data_termino: projeto.data_termino ?? '',
    responsavel_id: String(projeto.responsavel_id),
  };
}

function paraApi(valores) {
  return {
    ...valores,
    data_termino: valores.data_termino || null,
    responsavel_id: Number(valores.responsavel_id),
  };
}

// Formulário de projeto, usado no cadastro e na edição.
//   projeto: dados atuais (somente na edição)
//   membros: lista de membros para a escolha do responsável
//   aoSalvar: função assíncrona que envia os dados para a API
export default function FormularioProjeto({ projeto, membros, aoSalvar, hrefCancelar }) {
  const formulario = useFormulario({
    valoresIniciais: projeto ? paraFormulario(projeto) : PROJETO_NOVO,
    validar: (valores) => validarProjeto(valores, membros),
    aoEnviar: (valores) => aoSalvar(paraApi(valores)),
  });

  return (
    <Formulario
      formulario={formulario}
      rotuloSalvar={projeto ? 'Salvar alterações' : 'Cadastrar projeto'}
      hrefCancelar={hrefCancelar}
    >
      <Campo rotulo="Nome do projeto" autoComplete="off" {...formulario.campo('nome')} />
      <Campo rotulo="Descrição" como="textarea" rows={4} {...formulario.campo('descricao')} />

      <Campo rotulo="Membro responsável" como="select" {...formulario.campo('responsavel_id')}>
        <option value="">Selecione um membro</option>
        {membros.map((membro) => (
          <option key={membro.id} value={membro.id}>
            {membro.nome}
            {membro.status === 'inativo' ? ' (inativo)' : ''}
          </option>
        ))}
      </Campo>

      <Campo rotulo="Status" como="select" {...formulario.campo('status')}>
        {paraOpcoes(STATUS_PROJETO).map(({ valor, rotulo }) => (
          <option key={valor} value={valor}>
            {rotulo}
          </option>
        ))}
      </Campo>

      <LinhaDeCampos>
        <Campo rotulo="Data de início" type="date" {...formulario.campo('data_inicio')} />
        <Campo
          rotulo="Data de término"
          type="date"
          opcional={formulario.valores.status !== 'concluido'}
          min={formulario.valores.data_inicio || undefined}
          {...formulario.campo('data_termino')}
        />
      </LinhaDeCampos>
    </Formulario>
  );
}
