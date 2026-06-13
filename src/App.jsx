import { useEffect, useMemo, useState } from "react";
import heroImage from "./assets/hero.png";
import "./App.css";
import AlumnoSelector from "./components/AlumnoSelector";
import Bracket from "./components/Bracket";
import Confirmacion from "./components/Confirmacion";
import CursoSelector from "./components/CursoSelector";
import Finalistas from "./components/Finalistas";
import {
  TOTAL_PARTICIPANTES,
  alumnosPorCurso,
  america,
  combinacionOficial,
  cursosDisponibles,
  europa,
  llavesFifa,
} from "./data";

const STORAGE_KEY = "mundial_votos";
const SORTEO_KEY = "mundial_sorteo";

function normalizarTexto(texto = "") {
  return texto.trim().toLowerCase();
}

function crearClaveCombinacion(equipoAmerica, equipoEuropa) {
  return `${equipoAmerica} vs ${equipoEuropa}`;
}

function crearIdVoto(curso, alumno) {
  return `${normalizarTexto(curso)}::${normalizarTexto(alumno)}`;
}

function esCombinacionCorrecta(equipoAmerica, equipoEuropa) {
  return (
    normalizarTexto(equipoAmerica) === normalizarTexto(combinacionOficial.america) &&
    normalizarTexto(equipoEuropa) === normalizarTexto(combinacionOficial.europa)
  );
}

function hidratarVoto(voto) {
  const americaElegida = voto.america ?? "";
  const europaElegida = voto.europa ?? "";

  return {
    id: voto.id ?? crearIdVoto(voto.curso ?? "", voto.alumno ?? ""),
    alumno: voto.alumno ?? "",
    curso: voto.curso ?? "",
    america: americaElegida,
    europa: europaElegida,
    combinacion: voto.combinacion ?? voto.final ?? crearClaveCombinacion(americaElegida, europaElegida),
    esCorrecto:
      typeof voto.esCorrecto === "boolean"
        ? voto.esCorrecto
        : esCombinacionCorrecta(americaElegida, europaElegida),
    fechaISO: voto.fechaISO ?? "",
    fechaTexto:
      voto.fechaTexto ??
      voto.fecha ??
      new Date().toLocaleString("es-AR", {
        dateStyle: "short",
        timeStyle: "short",
      }),
  };
}

function getStoredVotes() {
  try {
    const savedVotes = localStorage.getItem(STORAGE_KEY);
    const parsedVotes = savedVotes ? JSON.parse(savedVotes) : [];
    return Array.isArray(parsedVotes) ? parsedVotes.map(hidratarVoto) : [];
  } catch {
    return [];
  }
}

function getStoredSorteo() {
  try {
    const savedSorteo = localStorage.getItem(SORTEO_KEY);
    return savedSorteo ? JSON.parse(savedSorteo) : null;
  } catch {
    return null;
  }
}

function crearFirmaSorteo(votosCorrectos) {
  return votosCorrectos
    .map((voto) => voto.id)
    .sort((a, b) => a.localeCompare(b))
    .join("|");
}

function sortearGanador(votosCorrectos) {
  if (votosCorrectos.length === 0) {
    return null;
  }

  if (votosCorrectos.length === 1) {
    return {
      firma: crearFirmaSorteo(votosCorrectos),
      ganadorId: votosCorrectos[0].id,
      ganadorNombre: votosCorrectos[0].alumno,
      ganadorCurso: votosCorrectos[0].curso,
      totalElegibles: 1,
    };
  }

  const indiceGanador = Math.floor(Math.random() * votosCorrectos.length);
  const ganador = votosCorrectos[indiceGanador];

  return {
    firma: crearFirmaSorteo(votosCorrectos),
    ganadorId: ganador.id,
    ganadorNombre: ganador.alumno,
    ganadorCurso: ganador.curso,
    totalElegibles: votosCorrectos.length,
  };
}

function App() {
  const [pantalla, setPantalla] = useState(1);
  const [curso, setCurso] = useState("");
  const [busqueda, setBusqueda] = useState("");
  const [alumnoSeleccionado, setAlumnoSeleccionado] = useState("");
  const [finalistaAmerica, setFinalistaAmerica] = useState("");
  const [finalistaEuropa, setFinalistaEuropa] = useState("");
  const [votos, setVotos] = useState(getStoredVotes);
  const [sorteo, setSorteo] = useState(getStoredSorteo);
  const [audioActivado, setAudioActivado] = useState(false);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(votos));
  }, [votos]);

  useEffect(() => {
    const votosCorrectos = votos.filter((voto) => voto.esCorrecto);
    const nuevaFirma = crearFirmaSorteo(votosCorrectos);

    if (votosCorrectos.length === 0) {
      setSorteo(null);
      localStorage.removeItem(SORTEO_KEY);
      return;
    }

    if (sorteo?.firma === nuevaFirma) {
      return;
    }

    const nuevoSorteo = sortearGanador(votosCorrectos);
    setSorteo(nuevoSorteo);
    localStorage.setItem(SORTEO_KEY, JSON.stringify(nuevoSorteo));
  }, [sorteo?.firma, votos]);

  const votosCorrectos = useMemo(
    () => votos.filter((voto) => voto.esCorrecto),
    [votos]
  );

  const alumnosFiltrados = useMemo(() => {
    const alumnos = alumnosPorCurso[curso] ?? [];
    const alumnosQueYaVotaron = new Set(
      votos
        .filter((voto) => normalizarTexto(voto.curso) === normalizarTexto(curso))
        .map((voto) => normalizarTexto(voto.alumno))
    );
    const alumnosDisponibles = alumnos.filter(
      (alumno) => !alumnosQueYaVotaron.has(normalizarTexto(alumno))
    );
    const termino = normalizarTexto(busqueda);

    if (!termino) {
      return alumnosDisponibles;
    }

    return alumnosDisponibles.filter((alumno) => normalizarTexto(alumno).includes(termino));
  }, [busqueda, curso, votos]);

  const votosHechos = votos.length;
  const votosPendientes = Math.max(TOTAL_PARTICIPANTES - votosHechos, 0);
  const videoActivo = pantalla === 2 || pantalla === 3;

  const resetFormulario = () => {
    setPantalla(1);
    setCurso("");
    setBusqueda("");
    setAlumnoSeleccionado("");
    setFinalistaAmerica("");
    setFinalistaEuropa("");
  };

  const handleCursoChange = (nuevoCurso) => {
    setCurso(nuevoCurso);
    setBusqueda("");
    setAlumnoSeleccionado("");
  };

  const registrarVoto = () => {
    if (!curso || !alumnoSeleccionado || !finalistaAmerica || !finalistaEuropa) {
      return;
    }

    const votoExistente = votos.some(
      (voto) =>
        normalizarTexto(voto.curso) === normalizarTexto(curso) &&
        normalizarTexto(voto.alumno) === normalizarTexto(alumnoSeleccionado)
    );

    if (votoExistente) {
      setPantalla(4);
      return;
    }

    const ahora = new Date();
    const nuevoVoto = {
      id: crearIdVoto(curso, alumnoSeleccionado),
      alumno: alumnoSeleccionado,
      curso,
      america: finalistaAmerica,
      europa: finalistaEuropa,
      combinacion: crearClaveCombinacion(finalistaAmerica, finalistaEuropa),
      esCorrecto: esCombinacionCorrecta(finalistaAmerica, finalistaEuropa),
      fechaISO: ahora.toISOString(),
      fechaTexto: ahora.toLocaleString("es-AR", {
        dateStyle: "short",
        timeStyle: "short",
      }),
    };

    setVotos((prevVotos) => [...prevVotos, nuevoVoto]);
    setPantalla(4);
  };

  return (
    <div className={`app ${videoActivo ? "app-video" : "app-estadio"}`}>
      {videoActivo ? (
        <>
          <video
            className="video-fondo"
            autoPlay
            loop
            muted={!audioActivado}
            playsInline
          >
            <source src="/video-mundial.mp4" type="video/mp4" />
          </video>
          <div className="overlay overlay-video"></div>
          <button
            type="button"
            className="audio-toggle"
            onClick={() => setAudioActivado((valorActual) => !valorActual)}
          >
            {audioActivado ? "Silenciar música" : "Activar música"}
          </button>
        </>
      ) : (
        <>
          <div className="overlay"></div>
          <div className="luces"></div>
        </>
      )}

      {pantalla === 1 && (
        <div className="screen shell home-shell">
          <img className="estrella-giratoria" src="/estrella.png" alt="Estrella giratoria" />
          <div className="fifa">FIFA WORLD CUP 2026</div>
          <h1>Mundial 2026</h1>
          <div className="sedes">USA • Canadá • México</div>
          <p className="subtitulo">Predicción escolar de semifinalistas y finalistas</p>

          <div className="hero-bubble">
            <img
              className="hero-flotante"
              src={heroImage}
              alt="Imagen animada del Mundial 2026"
            />
          </div>

          <div className="glass-panel">
            <CursoSelector
              cursos={cursosDisponibles}
              curso={curso}
              onCursoChange={handleCursoChange}
            >
              {curso && (
                <AlumnoSelector
                  alumnos={alumnosFiltrados}
                  busqueda={busqueda}
                  onBusquedaChange={setBusqueda}
                  alumnoSeleccionado={alumnoSeleccionado}
                  onAlumnoSelect={setAlumnoSeleccionado}
                  onContinuar={() => setPantalla(2)}
                />
              )}
            </CursoSelector>
          </div>

          <div className="stats-grid">
            <div className="stat-bubble">
              <strong>{TOTAL_PARTICIPANTES}</strong>
              <span>Participantes</span>
            </div>
            <div className="stat-bubble">
              <strong>{votosHechos}</strong>
              <span>Votos hechos</span>
            </div>
            <div className="stat-bubble">
              <strong>{votosPendientes}</strong>
              <span>Votos faltantes</span>
            </div>
          </div>
        </div>
      )}

      {pantalla === 2 && (
        <Finalistas
          america={america}
          europa={europa}
          finalistaAmerica={finalistaAmerica}
          finalistaEuropa={finalistaEuropa}
          onSelectAmerica={setFinalistaAmerica}
          onSelectEuropa={setFinalistaEuropa}
          onContinuar={() => setPantalla(3)}
          onVolver={() => setPantalla(1)}
        />
      )}

      {pantalla === 3 && (
        <Bracket
          finalistaAmerica={finalistaAmerica}
          finalistaEuropa={finalistaEuropa}
          llaves={llavesFifa}
          onRegistrar={registrarVoto}
          onVolver={() => setPantalla(2)}
        />
      )}

      {pantalla === 4 && (
        <Confirmacion
          combinacionOficial={combinacionOficial}
          sorteo={sorteo}
          totalParticipantes={TOTAL_PARTICIPANTES}
          votos={votos}
          votosCorrectos={votosCorrectos}
          onNuevaPrediccion={resetFormulario}
        />
      )}
    </div>
  );
}

export default App;
