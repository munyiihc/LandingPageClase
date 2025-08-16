import React from "react";                             // Importa React (necesario para usar JSX)
import Navbar from "./components/Navbar.jsx";          // Importa el componente Navbar (barra de navegación)
import Principal from "./components/Principal.jsx";    // Importa el componente Principal (sección introductoria)  
import Card from "./components/Card.jsx";              // Importa el componente Card (tarjeta de contenido)
import Footer from "./components/Footer.jsx";          // Importa el componente Footer (pie de página)

const App = () => {                         // Componente funcional principal de la aplicación
  const cardContent = {                     // Objeto que contiene el contenido de las tarjetas
    title: "Card Title",                    // Título de la tarjeta 
    text: "Some quick example text to build on the card title and make up the bulk of the card's content.",          // Texto descriptivo
    imageUrl: "https://picsum.photos/400/200",            // URL de la imagen de la tarjeta
    linkUrl: "#"                                          // Enlace del botón de la tarjeta
  };

  // Retorna el JSX del componente App
  return (
    <>
      <Navbar />  {/* Componente de navegación superior */}
      <Principal />   {/* Componente principal que muestra un mensaje de bienvenida */}
      <div className="container">                   {/* Contenedor para alinear el contenido de las tarjetas */}
        <div className="row">                       {/* Fila de Bootstrap para las tarjetas */}
          {[...Array(4)].map((_, i) => (            // Crea un array de 4 elementos para renderizar 4 tarjetas
            <Card key={i} {...cardContent} />       // Renderiza el componente Card con props del objeto cardContent
                                                    // La key es el índice del mapa, necesaria para listas en React
          ))}
        </div>
      </div>
      <Footer />      {/* Componente de pie de página */}
    </>
  );
};
export default App;                // Exporta el componente App para que pueda ser usado por otros archivos (como main.jsx)
