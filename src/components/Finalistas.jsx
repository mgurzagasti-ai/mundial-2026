function Finalistas({
  america,
  europa,
  finalistaAmerica,
  finalistaEuropa,
  onSelectAmerica,
  onSelectEuropa,
  onContinuar,
  onVolver,
}) {
  return (
    <div className="screen shell transparent-shell">
      <div className="section-kicker">Pantalla 2</div>
      <h2>Elegí los dos semifinalistas que querés llevar al cruce final</h2>
      <p className="texto-secundario centrado">
        Un país a la izquierda, otro a la derecha, con el video de fondo visible.
      </p>

      <div className="selection-summary">
        <div className="preview-final bubble-row">
          <div className="equipo-preview">{finalistaAmerica || "América"}</div>
          <div className="vs">VS</div>
          <div className="equipo-preview">{finalistaEuropa || "Europa"}</div>
        </div>
      </div>

      <div className="country-columns wide-cards">
        <section className="country-column">
          <h3>País de América</h3>
          <div className="country-list">
            {america.map((pais) => (
              <button
                key={pais}
                type="button"
                className={`tarjeta-pais ${finalistaAmerica === pais ? "seleccionado" : ""}`}
                onClick={() => onSelectAmerica(pais)}
              >
                {pais}
              </button>
            ))}
          </div>
        </section>

        <section className="country-column">
          <h3>País de Europa</h3>
          <div className="country-list">
            {europa.map((pais) => (
              <button
                key={pais}
                type="button"
                className={`tarjeta-pais ${finalistaEuropa === pais ? "seleccionado" : ""}`}
                onClick={() => onSelectEuropa(pais)}
              >
                {pais}
              </button>
            ))}
          </div>
        </section>
      </div>

      <div className="action-row">
        <button type="button" className="continuar-btn secondary-btn" onClick={onVolver}>
          Volver
        </button>
        <button
          type="button"
          className="continuar-btn"
          disabled={!finalistaAmerica || !finalistaEuropa}
          onClick={onContinuar}
        >
          Generar llaves
        </button>
      </div>
    </div>
  );
}

export default Finalistas;
