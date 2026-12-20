import { useId } from 'react';
import estilos from './Campo.module.css';

// "como" define o elemento usado: 'input' (padrão), 'select' ou 'textarea'.
export default function Campo({
  rotulo,
  erro,
  dica,
  opcional = false,
  como: Controle = 'input',
  children,
  ...propriedades
}) {
  const id = useId();
  const idDaMensagem = `${id}-mensagem`;
  const mensagem = erro || dica;

  return (
    <div className={estilos.campo}>
      <label htmlFor={id} className={estilos.rotulo}>
        {rotulo}
        {opcional && <span className={estilos.opcional}> (opcional)</span>}
      </label>

      <Controle
        id={id}
        className={estilos.controle}
        aria-invalid={erro ? true : undefined}
        aria-describedby={mensagem ? idDaMensagem : undefined}
        {...propriedades}
      >
        {children}
      </Controle>

      {mensagem && (
        <p id={idDaMensagem} className={erro ? estilos.erro : estilos.dica}>
          {mensagem}
        </p>
      )}
    </div>
  );
}
