import { useState, useEffect } from "react";
import "./app.css"

function App() {
  // Estados
  const [personaje, setPersonaje] = useState(null);
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState(null);

  // Función que carga un personaje aleatorio
  const cargarPersonaje = async () => {
    // reiniciamos estados antes de cargar
    setCargando(true);
    setError(null);

    try {
      // generar id aleatorio
      const id = Math.floor(Math.random() * 826) + 1;

      // hacer petición a la API
      const res = await fetch(
        `https://rickandmortyapi.com/api/character/${id}`
      );

      // convertir respuesta a JSON
      const data = await res.json();

      // guardar personaje en estado
      setPersonaje(data);
    } catch (err) {
      // guardar error si algo falla
      setError(err.message);
    } finally {
      // siempre se ejecuta
      setCargando(false);
    }
  };

  // cargar personaje al iniciar la app
  useEffect(() => {
    cargarPersonaje();
  }, []);

  return (
    <div
      style={{
        padding: "20px",
        fontFamily: "sans-serif",
        textAlign: "center",
      }}
    >
      <h1>Personaje Aleatorio</h1>

      <button onClick={cargarPersonaje}>
        Otro personaje
      </button>

      {/* loading */}
      {cargando && <p>Cargando...</p>}

      {/* error */}
      {error && <p>Error: {error}</p>}

      {/* personaje */}
      {personaje && !cargando && (
        <div style={{ marginTop: "20px" }}>
          <img src={personaje.image} alt={personaje.name} />

          <h2>{personaje.name}</h2>

          <p>Especie: {personaje.species}</p>

          <p>Estado: {personaje.status}</p>

          <p>Origen: {personaje.origin.name}</p>
        </div>
      )}
    </div>
  );
}

export default App;