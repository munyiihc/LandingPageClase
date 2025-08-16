import React from "react";        // Importa React para poder usar JSX y crear componentes

const Navbar = () => (
  <nav className="navbar navbar-expand-lg navbar-dark bg-dark">               {/* Barra de navegación de Bootstrap con fondo oscuro y texto claro */}
    <div className="container">                                               {/* Contenedor para alinear el contenido de la barra de navegación */}
      <a className="navbar-brand" href="#">Start Bootstrap</a>                {/* Nombre del sitio web, se muestra como un enlace */}
      <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarNav">         {/* Botón para colapsar el menú en pantallas pequeñas */}
        <span className="navbar-toggler-icon"></span>                         {/* Icono del botón de menú para pantallas pequeñas */}
      </button>
      <div className="collapse navbar-collapse justify-content-end" id="navbarNav">          {/* Contenido de la barra de navegación que se colapsa en pantallas pequeñas */}
        <ul className="navbar-nav">                                                          {/* Lista de enlaces de navegación */}
          <li className="nav-item"><a className="nav-link" href="#">Home</a></li>            {/* Enlace a la página de inicio */}
          <li className="nav-item"><a className="nav-link" href="#">About</a></li>           {/* Enlace a la sección "Acerca de" */}
          <li className="nav-item"><a className="nav-link" href="#">Service</a></li>         {/* Enlace a la sección "Servicios" */}
          <li className="nav-item"><a className="nav-link" href="#">Contact</a></li>         {/* Enlace a la sección "Contacto" */}
        </ul>
      </div>
    </div>
  </nav>
);

export default Navbar;  // Exporta el componente Navbar para que pueda ser usado por otros archivos (como App.jsx)
