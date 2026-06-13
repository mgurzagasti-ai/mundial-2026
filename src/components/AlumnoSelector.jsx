function AlumnoSelector({
  alumnos,
  busqueda,
  onBusquedaChange,
  alumnoSeleccionado,
  onAlumnoSelect,
  onContinuar,
}) {
  return (
    <>
      <div className="buscador-container">
        <label className="field-label" htmlFor="alumno-buscador">
          Alumno
        </label>
        <input
          id="alumno-buscador"
          type="text"
          placeholder="Buscar alumno..."
          className="buscador"
          value={busqueda}
          onChange={(event) => onBusquedaChange(event.target.value)}
        />

        {alumnos.length === 0 ? (
          <p className="texto-secundario">
            No hay alumnos disponibles en este curso o ya registraron su voto.
          </p>
        ) : (
          <div className="lista-alumnos">
            {alumnos.map((alumno) => (
              <button
                key={alumno}
                type="button"
                className={`alumno-item ${alumnoSeleccionado === alumno ? "activo" : ""}`}
                onClick={() => onAlumnoSelect(alumno)}
              >
                {alumno}
              </button>
            ))}
          </div>
        )}
      </div>

      {alumnoSeleccionado && (
        <div className="alumno-seleccionado">
          <h3>Alumno seleccionado</h3>
          <p>{alumnoSeleccionado}</p>
          <button type="button" className="continuar-btn" onClick={onContinuar}>
            Continuar a semifinalistas
          </button>
        </div>
      )}
    </>
  );
}

export default AlumnoSelector;
