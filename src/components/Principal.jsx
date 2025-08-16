import React from "react";     // Importa React para poder usar JSX y crear componentes

const Principal = () => (                                           // Componente funcional Principal que representa la sección principal de la página
  <div className="p-5 mb-4 bg-secondary text-white">                {/* Sección con padding, margen inferior, fondo secundario y texto blanco */}
    <div className="container py-5">                                {/* Contenedor para alinear el contenido de la sección principal */}
      <h1 className="display-5 fw-bold">A Warm Welcome</h1>         {/* Título principal de la sección, con tamaño grande y peso de fuente bold */}
      <p className="fs-4">                                          {/* Texto descriptivo de la sección, con tamaño de fuente grande */}
        Some quick example text to build on the card title and make up the bulk of the card's content.
      </p>
      <button className="btn btn-light btn-lg">Card link</button>   {/* Botón de enlace con estilo de Bootstrap, tamaño grande y fondo claro */}
    </div>
  </div>
);

export default Principal;      // Exporta el componente Principal para que pueda ser usado por otros archivos (como App.jsx)
