function agruparVotosPorCurso(votos) {
  return Object.entries(
    votos.reduce((acumulado, voto) => {
      if (!acumulado[voto.curso]) {
        acumulado[voto.curso] = {};
      }

      if (!acumulado[voto.curso][voto.combinacion]) {
        acumulado[voto.curso][voto.combinacion] = {
          esCorrecto: voto.esCorrecto,
          votos: [],
        };
      }

      acumulado[voto.curso][voto.combinacion].votos.push(voto);
      return acumulado;
    }, {})
  );
}

function ordenarGrupos(grupos) {
  return Object.entries(grupos).sort((grupoA, grupoB) => {
    const [combinacionA, datosA] = grupoA;
    const [combinacionB, datosB] = grupoB;

    if (datosA.esCorrecto !== datosB.esCorrecto) {
      return datosA.esCorrecto ? -1 : 1;
    }

    if (datosB.votos.length !== datosA.votos.length) {
      return datosB.votos.length - datosA.votos.length;
    }

    return combinacionA.localeCompare(combinacionB);
  });
}

function Confirmacion({
  combinacionOficial,
  sorteo,
  totalParticipantes,
  votos,
  votosCorrectos,
  onNuevaPrediccion,
}) {
  const votosAgrupados = agruparVotosPorCurso(votos);
  const votosPendientes = Math.max(totalParticipantes - votos.length, 0);

  return (
    <div className="screen shell confirmation-shell">
      <div className="section-kicker">Pantalla 4</div>
      <h2>Votos guardados y bloqueados</h2>
      <p className="texto-secundario centrado">
        Una vez registrado, el voto ya no se modifica. Acá solo se corrobora y se separa por
        curso y por combinación elegida.
      </p>

      <div className="summary-ribbon">
        <div className="summary-pill">
          <strong>{votos.length}</strong>
          <span>Votos guardados</span>
        </div>
        <div className="summary-pill">
          <strong>{votosPendientes}</strong>
          <span>Votos faltantes</span>
        </div>
        <div className="summary-pill">
          <strong>{votosCorrectos.length}</strong>
          <span>Coincidencias oficiales</span>
        </div>
      </div>

      <section className="draw-card">
        <h3>Semifinalistas correctos</h3>
        <p>
          Combinación oficial: <strong>{combinacionOficial.america}</strong> vs{" "}
          <strong>{combinacionOficial.europa}</strong>
        </p>

        {votosCorrectos.length === 0 && (
          <p className="texto-secundario">Todavía no hay votos correctos para entrar al sorteo.</p>
        )}

        {votosCorrectos.length === 1 && sorteo && (
          <p>
            Solo hay un voto correcto: <strong>{sorteo.ganadorNombre}</strong> de{" "}
            <strong>{sorteo.ganadorCurso}</strong>. No hace falta sorteo.
          </p>
        )}

        {votosCorrectos.length > 1 && sorteo && (
          <p>
            Sorteo realizado entre <strong>{sorteo.totalElegibles}</strong> alumnos. Ganador actual:{" "}
            <strong>{sorteo.ganadorNombre}</strong> de <strong>{sorteo.ganadorCurso}</strong>.
          </p>
        )}
      </section>

      {votos.length === 0 && <p className="texto-secundario">Todavía no hay votos cargados.</p>}

      <div className="course-groups">
        {votosAgrupados.map(([curso, grupos]) => (
          <section key={curso} className="course-card">
            <div className="course-header">
              <h3>{curso}</h3>
              <span>{Object.values(grupos).reduce((total, grupo) => total + grupo.votos.length, 0)} voto(s)</span>
            </div>

            <div className="vote-group-list">
              {ordenarGrupos(grupos).map(([combinacion, datos]) => (
                <article
                  key={`${curso}-${combinacion}`}
                  className={`vote-group ${datos.esCorrecto ? "correct-group" : ""}`}
                >
                  <div className="vote-group-header">
                    <div>
                      <strong>{combinacion}</strong>
                      <p>{datos.esCorrecto ? "Grupo correcto para sorteo" : "Grupo con combinación distinta"}</p>
                    </div>
                    <span>{datos.votos.length} alumno(s)</span>
                  </div>

                  <div className="vote-audit-list">
                    {datos.votos.map((voto) => (
                      <div key={voto.id} className="vote-audit-item">
                        <span>{voto.alumno}</span>
                        <small>{voto.fechaTexto}</small>
                      </div>
                    ))}
                  </div>
                </article>
              ))}
            </div>
          </section>
        ))}
      </div>

      <button type="button" className="continuar-btn" onClick={onNuevaPrediccion}>
        Nueva predicción
      </button>
    </div>
  );
}

export default Confirmacion;
