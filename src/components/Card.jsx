import React from "react";   // Importa React para poder usar JSX y crear componentes

const Card = ({ title, text, imageUrl, linkUrl }) => (                  // Componente funcional Card que recibe props para mostrar una tarjeta
  <div className="col-md-3 col-sm-6 mb-4">                              {/* Columna de Bootstrap para la tarjeta, ocupa 3 columnas en pantallas medianas y 6 en pequeñas */}
    <div className="card h-100">                                        {/* Tarjeta de Bootstrap con altura automática */}
      <img src={imageUrl} className="card-img-top" alt="Card" />        {/* Imagen de la tarjeta, usa la URL pasada como prop */}
      <div className="card-body text-center">                           {/* Cuerpo de la tarjeta con texto centrado */}
        <h5 className="card-title"><strong>{title}</strong></h5>        {/* Título de la tarjeta, se muestra en negrita */}
        <p className="card-text">{text}</p>                             {/* Texto descriptivo de la tarjeta */}   
        <a href={linkUrl} className="btn btn-link">Go somewhere</a>     {/* Botón de enlace que redirige a la URL pasada como prop */}
      </div>
    </div>
  </div>
);

export default Card;                                                     // Exporta el componente Card para que pueda ser usado por otros archivos (como App.jsx)
