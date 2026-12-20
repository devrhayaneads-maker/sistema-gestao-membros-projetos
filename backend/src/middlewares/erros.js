import { ErroApp } from '../errors/ErroApp.js';

// Códigos de erro do MySQL que indicam problema de acesso ao banco.
const ERROS_DE_CONEXAO = [
  'ECONNREFUSED',
  'ECONNRESET',
  'ETIMEDOUT',
  'ENOTFOUND',
  'PROTOCOL_CONNECTION_LOST',
  'ER_ACCESS_DENIED_ERROR',
  'ER_BAD_DB_ERROR',
  'ER_NO_SUCH_TABLE',
];

// Transforma qualquer erro em um ErroApp, para que a resposta tenha sempre o mesmo formato.
function converterErro(erro) {
  if (erro instanceof ErroApp) {
    return erro;
  }

  // JSON malformado no corpo da requisição (erro gerado pelo express.json).
  if (erro.type === 'entity.parse.failed') {
    return ErroApp.validacao('O corpo da requisição não é um JSON válido.');
  }

  // Restrições do banco: última barreira caso uma regra escape das validações da aplicação.
  if (erro.code === 'ER_DUP_ENTRY') {
    return ErroApp.conflito('Já existe um registro com estes dados.');
  }
  if (erro.code === 'ER_ROW_IS_REFERENCED_2') {
    return ErroApp.conflito('Este registro está vinculado a outros dados e não pode ser excluído.');
  }
  if (erro.code === 'ER_NO_REFERENCED_ROW_2') {
    return ErroApp.validacao('O membro responsável informado não existe.');
  }
  if (erro.code === 'ER_CHECK_CONSTRAINT_VIOLATED') {
    return ErroApp.validacao('Os dados informados são inconsistentes.');
  }

  if (ERROS_DE_CONEXAO.includes(erro.code)) {
    return ErroApp.bancoIndisponivel(
      'Não foi possível acessar o banco de dados. Tente novamente em instantes.',
    );
  }

  return new ErroApp(500, 'ERRO_INTERNO', 'Ocorreu um erro inesperado no servidor.');
}

export function rotaNaoEncontrada(req, res, next) {
  next(ErroApp.naoEncontrado(`Rota não encontrada: ${req.method} ${req.originalUrl}`));
}

// Middleware final: recebe todos os erros lançados nas rotas e devolve a resposta em JSON.
// O Express identifica um middleware de erro pelos quatro parâmetros.
export function tratarErros(erro, req, res, next) {
  const erroApp = converterErro(erro);

  if (erroApp.status >= 500) {
    console.error(erro);
  }

  res.status(erroApp.status).json({
    erro: {
      codigo: erroApp.codigo,
      mensagem: erroApp.message,
      campos: erroApp.campos,
    },
  });
}
