import Aviso from './Aviso';
import Botao from './Botao';
import estilos from './Formulario.module.css';

export default function Formulario({ formulario, rotuloSalvar, hrefCancelar, children }) {
  return (
    // noValidate: as mensagens de validação são as da aplicação, não as do navegador.
    <form className={estilos.formulario} onSubmit={formulario.enviar} noValidate>
      {formulario.erroGeral && <Aviso mensagem={formulario.erroGeral} />}

      <div className={estilos.campos}>{children}</div>

      <div className={estilos.acoes}>
        <Botao type="submit" variante="primario" disabled={formulario.enviando}>
          {formulario.enviando ? 'Salvando…' : rotuloSalvar}
        </Botao>
        <Botao href={hrefCancelar}>Cancelar</Botao>
      </div>
    </form>
  );
}

export function LinhaDeCampos({ children }) {
  return <div className={estilos.linha}>{children}</div>;
}
