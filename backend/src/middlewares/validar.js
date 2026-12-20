import { ErroApp } from '../errors/ErroApp.js';

// Converte os erros do zod em um objeto { campo: 'mensagem' } (a primeira mensagem de cada campo).
function mensagensPorCampo(erroZod) {
  const campos = {};
  for (const problema of erroZod.issues) {
    const campo = problema.path.join('.');
    campos[campo] ??= problema.message;
  }
  return campos;
}

// Middleware que valida partes da requisição antes de chegar ao controller.
// Exemplo: validar({ params: idSchema, body: membroSchema })
// Os dados já validados e convertidos ficam disponíveis em req.validado.
export function validar(schemas) {
  return (req, res, next) => {
    req.validado = {};

    for (const [origem, schema] of Object.entries(schemas)) {
      const resultado = schema.safeParse(req[origem] ?? {});

      if (!resultado.success) {
        throw ErroApp.validacao(
          'Dados inválidos. Verifique os campos informados.',
          mensagensPorCampo(resultado.error),
        );
      }

      req.validado[origem] = resultado.data;
    }

    next();
  };
}
