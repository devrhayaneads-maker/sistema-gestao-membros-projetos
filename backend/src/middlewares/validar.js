import { ErroApp } from '../errors/ErroApp.js';

function mensagensPorCampo(erroZod) {
  const campos = {};
  for (const problema of erroZod.issues) {
    const campo = problema.path.join('.');
    // Fica apenas a primeira mensagem de cada campo.
    campos[campo] ??= problema.message;
  }
  return campos;
}

// No Express 5 o req.query é somente leitura, por isso os dados validados
// e convertidos ficam em req.validado.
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
