import React from "react";                                              // Importa React para poder usar JSX y crear componentes

const Footer = () => (                                                  // Componente funcional Footer que representa el pie de página
  <footer className="bg-dark text-white text-center py-3 mt-4">         {/* Pie de página con fondo oscuro, texto blanco, centrado y con padding */}
    <div className="container">                                         {/* Contenedor para el contenido del pie de página */}                   
      <small>Copyright © Your Website 2019</small>                      {/* Texto de copyright con año y nombre del sitio web */}
    </div>
  </footer>
);

export default Footer;                                                  // Exporta el componente Footer para que pueda ser usado por otros archivos (como App.jsx)
