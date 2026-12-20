// Validações dos formulários, feitas no navegador antes de enviar os dados.
// Cada função devolve um objeto { campo: 'mensagem' }; vazio significa que está tudo certo.
// A API repete essas validações, pois é ela quem garante a integridade dos dados.
import { STATUS_PROJETO_ABERTO } from './constantes';

const FORMATO_EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

// Confere um texto obrigatório com tamanho mínimo. Devolve a mensagem de erro ou undefined.
function validarTexto(valor, minimo, mensagemVazio, mensagemCurto) {
  const texto = valor.trim();
  if (texto.length === 0) {
    return mensagemVazio;
  }
  if (texto.length < minimo) {
    return mensagemCurto;
  }
  return undefined;
}

// Remove do objeto os campos sem erro.
function somenteErros(erros) {
  return Object.fromEntries(Object.entries(erros).filter(([, mensagem]) => mensagem));
}

export function validarMembro({ nome, email, cargo }) {
  const emailInformado = email.trim();

  return somenteErros({
    nome: validarTexto(nome, 3, 'Informe o nome.', 'O nome deve ter pelo menos 3 caracteres.'),
    email:
      (emailInformado.length === 0 && 'Informe o e-mail.') ||
      (!FORMATO_EMAIL.test(emailInformado) && 'Informe um e-mail válido, como nome@empresa.com.'),
    cargo: validarTexto(
      cargo,
      2,
      'Informe o cargo ou função.',
      'O cargo deve ter pelo menos 2 caracteres.',
    ),
  });
}

function validarDataTermino({ status, data_inicio, data_termino }) {
  if (!data_termino) {
    return status === 'concluido' && 'Informe a data de término de um projeto concluído.';
  }
  // Datas no formato AAAA-MM-DD podem ser comparadas como texto.
  return (
    data_inicio &&
    data_termino < data_inicio &&
    'A data de término não pode ser anterior à data de início.'
  );
}

function validarResponsavel({ status, responsavel_id }, membros) {
  if (!responsavel_id) {
    return 'Selecione o membro responsável.';
  }
  const responsavel = membros.find((membro) => membro.id === Number(responsavel_id));
  const projetoEmAberto = STATUS_PROJETO_ABERTO.includes(status);

  return (
    projetoEmAberto &&
    responsavel?.status === 'inativo' &&
    'Projetos planejados ou em andamento precisam de um responsável ativo.'
  );
}

export function validarProjeto(projeto, membros) {
  return somenteErros({
    nome: validarTexto(
      projeto.nome,
      3,
      'Informe o nome do projeto.',
      'O nome deve ter pelo menos 3 caracteres.',
    ),
    descricao: validarTexto(
      projeto.descricao,
      10,
      'Informe a descrição.',
      'A descrição deve ter pelo menos 10 caracteres.',
    ),
    data_inicio: !projeto.data_inicio && 'Informe a data de início.',
    data_termino: validarDataTermino(projeto),
    responsavel_id: validarResponsavel(projeto, membros),
  });
}
