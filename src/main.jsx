import React from "react";                          // Importa React para poder usar JSX y crear componentes
import ReactDOM from "react-dom/client";            // Importa ReactDOM para renderizar la aplicación en el DOM
import App from "./App.jsx";                        // Importa el componente principal de la aplicación   
import 'bootstrap/dist/css/bootstrap.min.css';      // Importa los estilos de Bootstrap para usar sus clases CSS
import 'bootstrap/dist/js/bootstrap.bundle.min.js'; // Importa el bundle de Bootstrap JS que incluye los componentes interactivos como el menú hamburguesa
import './index.css';                               // Importa los estilos personalizados de la aplicación

ReactDOM.createRoot(document.getElementById('root')).render(    // Selecciona el elemento con id 'root' y renderiza la aplicación dentro de él
  <React.StrictMode>   {/* Modo estricto de React para detectar problemas en el código */}
    <App />            {/* Renderiza el componente App, que es el componente principal de la aplicación */}
  </React.StrictMode>
);
