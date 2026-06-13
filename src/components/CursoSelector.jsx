function CursoSelector({ cursos, curso, onCursoChange, children }) {
  return (
    <>
      <label className="field-label" htmlFor="curso-selector">
        Curso
      </label>
      <select
        id="curso-selector"
        className="selector"
        value={curso}
        onChange={(event) => onCursoChange(event.target.value)}
      >
        <option value="">Seleccioná tu curso</option>
        {cursos.map((cursoDisponible) => (
          <option key={cursoDisponible} value={cursoDisponible}>
            {cursoDisponible}
          </option>
        ))}
      </select>
      {children}
    </>
  );
}

export default CursoSelector;
