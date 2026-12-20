'use client';

import { useState } from 'react';

// Controla os valores, os erros e o envio de um formulário.
//   valoresIniciais: objeto com um valor para cada campo
//   validar: função que recebe os valores e devolve { campo: 'mensagem' }
//   aoEnviar: função assíncrona chamada com os valores quando estão válidos
export function useFormulario({ valoresIniciais, validar, aoEnviar }) {
  const [valores, setValores] = useState(valoresIniciais);
  const [erros, setErros] = useState({});
  const [erroGeral, setErroGeral] = useState(null);
  const [enviando, setEnviando] = useState(false);

  function alterar(evento) {
    const { name, value } = evento.target;
    setValores((atuais) => ({ ...atuais, [name]: value }));
    // O erro do campo some assim que a pessoa volta a editá-lo.
    setErros((atuais) => ({ ...atuais, [name]: undefined }));
  }

  async function enviar(evento) {
    evento.preventDefault();

    const errosEncontrados = validar(valores);
    setErros(errosEncontrados);
    setErroGeral(null);
    if (Object.keys(errosEncontrados).length > 0) {
      return;
    }

    setEnviando(true);
    try {
      // Em caso de sucesso a página redireciona, então o botão segue desabilitado.
      await aoEnviar(valores);
    } catch (erro) {
      // Erros devolvidos pela API aparecem no topo e, quando houver, nos campos.
      setErros(erro.campos ?? {});
      setErroGeral(erro.message);
      setEnviando(false);
    }
  }

  // Propriedades de um campo do formulário. Uso: <Campo {...formulario.campo('nome')} />
  function campo(nome) {
    return { name: nome, value: valores[nome], onChange: alterar, erro: erros[nome] };
  }

  return { valores, erroGeral, enviando, campo, enviar };
}
