import Aviso from './Aviso';
import Botao from './Botao';
import estilos from './Formulario.module.css';

// Estrutura comum dos formulários de cadastro e edição: mensagem de erro geral,
// campos (children) e os botões de salvar e cancelar.
// "formulario" é o objeto devolvido pelo hook useFormulario.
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

// Coloca campos lado a lado em telas largas (por exemplo, as duas datas do projeto).
export function LinhaDeCampos({ children }) {
  return <div className={estilos.linha}>{children}</div>;
}
