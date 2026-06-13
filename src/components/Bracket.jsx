function MatchCard({ equipoA, equipoB, destacado }) {
  const esASeleccionado = destacado === equipoA;
  const esBSeleccionado = destacado === equipoB;

  return (
    <div className="bracket-match">
      <div className={`team-slot ${esASeleccionado ? "highlighted" : ""}`}>{equipoA}</div>
      <div className={`team-slot ${esBSeleccionado ? "highlighted" : ""}`}>{equipoB}</div>
    </div>
  );
}

function RoundColumn({ titulo, partidos, destacado, compacta = false, alineacion = "left" }) {
  return (
    <section className={`round-column ${compacta ? "compact" : ""} ${alineacion}`}>
      <h3>{titulo}</h3>
      <div className="round-stack">
        {partidos.map(([equipoA, equipoB]) => (
          <MatchCard
            key={`${titulo}-${equipoA}-${equipoB}`}
            equipoA={equipoA}
            equipoB={equipoB}
            destacado={destacado}
          />
        ))}
      </div>
    </section>
  );
}

function Bracket({ finalistaAmerica, finalistaEuropa, llaves, onRegistrar, onVolver }) {
  return (
    <div className="screen shell bracket-shell">
      <div className="section-kicker">Pantalla 3</div>
      <h2>Octavos y cuartos estilo FIFA</h2>
      <p className="texto-secundario centrado">
        Las llaves muestran el recorrido visual y resaltan los países elegidos.
      </p>

      <div className="fifa-bracket">
        <div className="bracket-side left">
          <RoundColumn
            titulo="Octavos"
            partidos={llaves.izquierda.octavos}
            destacado={finalistaEuropa}
            alineacion="left"
          />
          <RoundColumn
            titulo="Cuartos"
            partidos={llaves.izquierda.cuartos}
            destacado={finalistaEuropa}
            compacta
            alineacion="left"
          />
        </div>

        <div className="bracket-center">
          <div className="semi-card">
            <span>Semifinalista europeo</span>
            <strong>{finalistaEuropa}</strong>
          </div>
          <div className="center-cup">
            <div className="cup-glow"></div>
            <div className="cup-copy">Hola campeón</div>
          </div>
          <div className="semi-card">
            <span>Semifinalista americano</span>
            <strong>{finalistaAmerica}</strong>
          </div>
          <div className="final-card">
            <div className="team-slot highlighted">{finalistaEuropa}</div>
            <div className="team-slot highlighted">{finalistaAmerica}</div>
          </div>
        </div>

        <div className="bracket-side right">
          <RoundColumn
            titulo="Cuartos"
            partidos={llaves.derecha.cuartos}
            destacado={finalistaAmerica}
            compacta
            alineacion="right"
          />
          <RoundColumn
            titulo="Octavos"
            partidos={llaves.derecha.octavos}
            destacado={finalistaAmerica}
            alineacion="right"
          />
        </div>
      </div>

      <div className="action-row">
        <button type="button" className="continuar-btn secondary-btn" onClick={onVolver}>
          Volver a elegir
        </button>
        <button type="button" className="continuar-btn" onClick={onRegistrar}>
          Guardar voto
        </button>
      </div>
    </div>
  );
}

export default Bracket;
