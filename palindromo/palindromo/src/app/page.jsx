"use client";


import { useState } from "react";


export default function Home() {
  const [inputText, setInputText] = useState("");
  const [resultado, setResultado] = useState("");


  function verificarPalindromo() {
    const textoFormatado = inputText.toLowerCase().replace(/[^a-zA-Z0-9]/g, "");
    const invertido = textoFormatado.split("").reverse().join("");


    let resposta = `O inverso de ${inputText} é ${inputText.split("").reverse().join("")}.`;


    if (textoFormatado === invertido) {
      resposta += `<br>${inputText} é um palíndromo!`;
    } else {
      resposta += `<br>${inputText} não é um palíndromo.`;
    }


    setResultado(resposta);
  }


  function handleKeyPress(event) {
    if (event.key === "Enter") {
      verificarPalindromo();
    }
  }


  return (
    <div className="container">
      <h1>Palíndromo</h1>
      <h2>Palíndromo é a frase ou palavra que mantém o mesmo sentido quando lida de trás pra frente.</h2>
      <h3><strong>Ex:</strong> Bob, Ana, arara, salas, ele, esse, osso, ovo, somos, sopapos, rir, seres.</h3>
      <p>Digite uma palavra ou frase para verificar se é um palíndromo:</p>
      <input
        type="text"
        value={inputText}
        onChange={(e) => setInputText(e.target.value)}
        onKeyPress={handleKeyPress}
        placeholder="Digite aqui..."
      />
      <button onClick={verificarPalindromo}>Verificar</button>
      <p dangerouslySetInnerHTML={{ __html: resultado }}></p>
    </div>
  );
}






