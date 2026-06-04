import { useState } from "react";

function SobreMi() {
  const [contador, setContador] = useState(0);

  function sumar() {
    setContador(contador + 1);
  }

  function restar() {
    setContador(contador - 1);
  }

  return (
    <div id="sobremi">
      <h2>Sobre mí</h2>
      <p>Me llamo José y estoy aprendiendo programación.</p>
      <p>Este es mi primer Landing Page.</p>

      <h3>Contador de visitas</h3>
      <p>Visitas: {contador}</p>
      <button onClick={sumar}>+1</button>
      <button onClick={restar}>-1</button>
    </div>
  );
}

export default SobreMi;
