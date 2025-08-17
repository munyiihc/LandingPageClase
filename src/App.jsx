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


/*PLANTEAMIENTO SI FUESEN CARDS DISTINTAS
const App = () => {                         // Componente funcional principal de la aplicación
  // Lista de contenidos para generar 4 cards distintas
  const cards = [
    {
      id: "c1",
      title: "Primer Lanzamiento",
      text: "Noticias del primer single y teaser del álbum.",
      imageUrl: "https://picsum.photos/seed/one/400/200",
      linkUrl: "#primer-lanzamiento"
    },
    {
      id: "c2",
      title: "Concierto en Valencia",
      text: "Fechas, ubicación y cómo conseguir entradas.",
      imageUrl: "https://picsum.photos/seed/two/400/200",
      linkUrl: "#concierto-valencia"
    },
    {
      id: "c3",
      title: "Detrás de Cámaras",
      text: "Clip del ensayo y creación en estudio.",
      imageUrl: "https://picsum.photos/seed/three/400/200",
      linkUrl: "#detras-de-camaras"
    },
    {
      id: "c4",
      title: "Merch Oficial",
      text: "Primer drop de camisetas y posters.",
      imageUrl: "https://picsum.photos/seed/four/400/200",
      linkUrl: "#merch"
    }
  ];

  // Retorna el JSX del componente App
  return (
    <>
      <Navbar />  {/* Componente de navegación superior */
     /* <Principal />   {/* Componente principal que muestra un mensaje de bienvenida */
     /* <div className="container">                   {/* Contenedor para alinear el contenido de las tarjetas */
       /* <div className="row">                       {/* Fila de Bootstrap para las tarjetas */
         /* {cards.map(card => (                      // Recorre la lista y renderiza una Card por cada objeto
            <Card key={card.id} {...card} />        // Pasa todas las props (title, text, imageUrl, linkUrl)
          ))}
        </div>
      </div>
      <Footer />      {/* Componente de pie de página */
/*    </>
  );
};

export default App;                // Exporta el componente App para que pueda ser usado por otros archivos (como main.jsx)
*/