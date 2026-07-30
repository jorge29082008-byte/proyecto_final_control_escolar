import { useEffect, useState } from "react";

function App() {
  const [alumnos, setAlumnos] = useState([]);
  const [materias, setMaterias] = useState([]);
  const [calificaciones, setCalificaciones] = useState([]);

  useEffect(() => {
    fetch("http://127.0.0.1:8000/api/alumnos/")
      .then((response) => response.json())
      .then((data) => setAlumnos(data))
      .catch((error) => console.error("Error al cargar alumnos:", error));

    fetch("http://127.0.0.1:8000/api/materias/")
      .then((response) => response.json())
      .then((data) => setMaterias(data))
      .catch((error) => console.error("Error al cargar materias:", error));

    fetch("http://127.0.0.1:8000/api/calificaciones/")
      .then((response) => response.json())
      .then((data) => setCalificaciones(data))
      .catch((error) =>
        console.error("Error al cargar calificaciones:", error)
      );
  }, []);

  return (
    <div>
      <h1>Control Escolar</h1>

      <h2>Alumnos</h2>
      <ul>
        {alumnos.map((alumno) => (
          <li key={alumno.id}>
            {alumno.nombre}
          </li>
        ))}
      </ul>

      <h2>Materias</h2>
      <ul>
        {materias.map((materia) => (
          <li key={materia.id}>
            {materia.nombre}
          </li>
        ))}
      </ul>

      <h2>Calificaciones</h2>
      <ul>
        {calificaciones.map((calificacion) => (
          <li key={calificacion.id}>
            Alumno: {calificacion.alumno} - Calificación:{" "}
            {calificacion.calificacion}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default App;