import { useState } from "react";

function Hero() {
  const [mensaje, setMensaje] = useState("");

  function handleClick() {
    setMensaje("Bienvenido, gracias por visitar mi página");
  }

  return (
    <div id="inicio">
      <h2>Hola, soy José Villaprado</h2>
      <p>Estudiante de Ingeniería en Software</p>
      <button onClick={handleClick}>Saludar</button>
      <p>{mensaje}</p>
    </div>
  );
}

export default Hero;
