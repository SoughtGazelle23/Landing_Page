function Card({ icono, titulo, descripcion, etiqueta }) {
  return (
    <div className="card">
      <div className="card-icon">{icono}</div>
      <h4>{titulo}</h4>
      <p>{descripcion}</p>
      <span className="card-tag">{etiqueta}</span>
    </div>
  );
}

export default Card;
