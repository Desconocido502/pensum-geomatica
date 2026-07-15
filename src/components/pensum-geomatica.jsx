import React, { useMemo, useState, useCallback } from "react";

/* ============================================================
   DATOS DEL PENSUM
   Ingeniero Agrónomo en Geomática y Tecnologías Espaciales
   Facultad de Agronomía — USAC
   ============================================================ */

const COURSES = [
  // Semestre 1
  { id: "mat1", name: "Matemática I", short: "Matemática I", sem: 1, hours: "3-2-4", credits: 5, prereqIds: [] },
  { id: "intro", name: "Introducción a la ingeniería y la geomática", short: "Intro. a la Geomática", sem: 1, hours: "3-2-4", credits: 5, prereqIds: [] },
  { id: "dibujo", name: "Dibujo y cartografía digital", short: "Dibujo y Cartografía", sem: 1, hours: "3-2-4", credits: 5, prereqIds: [] },
  { id: "geoapl", name: "Geografía aplicada", short: "Geografía Aplicada", sem: 1, hours: "3-2-4", credits: 5, prereqIds: [] },
  { id: "socio", name: "Sociología de Guatemala e introducción al catastro", short: "Sociología GT", sem: 1, hours: "3-0-3", credits: 3, prereqIds: [] },

  // Semestre 2
  { id: "mat2", name: "Matemática II", short: "Matemática II", sem: 2, hours: "3-2-4", credits: 5, prereqIds: ["mat1"] },
  { id: "fisica", name: "Física aplicada a las geociencias", short: "Física Geociencias", sem: 2, hours: "3-2-4", credits: 5, prereqIds: ["mat1"] },
  { id: "econ", name: "Economía general", short: "Economía General", sem: 2, hours: "3-2-4", credits: 5, prereqIds: ["intro"] },
  { id: "topo1", name: "Topografía I", short: "Topografía I", sem: 2, hours: "3-2-4", credits: 5, prereqIds: ["dibujo", "mat1"] },
  { id: "etica", name: "Ética universitaria y habilidades blandas", short: "Ética y Hab. Blandas", sem: 2, hours: "3-2-4", credits: 5, prereqIds: ["socio"] },

  // Semestre 3
  { id: "mat3", name: "Matemática III", short: "Matemática III", sem: 3, hours: "3-2-4", credits: 5, prereqIds: ["mat2"] },
  { id: "estad", name: "Estadística general", short: "Estadística General", sem: 3, hours: "3-2-4", credits: 5, prereqIds: ["mat2", "econ"] },
  { id: "prog1", name: "Programación I", short: "Programación I", sem: 3, hours: "3-2-4", credits: 5, prereqIds: ["mat2"] },
  { id: "basedatos", name: "Bases de datos", short: "Bases de Datos", sem: 3, hours: "3-2-4", credits: 5, prereqIds: ["intro"] },
  { id: "topo2", name: "Topografía II", short: "Topografía II", sem: 3, hours: "3-2-4", credits: 5, prereqIds: ["topo1"] },
  { id: "metodo", name: "Metodología científica", short: "Metodología Científica", sem: 3, hours: "3-0-3", credits: 3, prereqIds: ["etica"] },

  // Semestre 4
  { id: "prog2", name: "Programación II aplicada a las geociencias", short: "Programación II", sem: 4, hours: "3-2-4", credits: 5, prereqIds: ["prog1"] },
  { id: "sig1", name: "Sistemas de información geográfica I", short: "SIG I", sem: 4, hours: "3-2-4", credits: 5, prereqIds: ["basedatos"] },
  { id: "geodesia", name: "Geodesia y controles geodésicos", short: "Geodesia", sem: 4, hours: "3-2-4", credits: 5, prereqIds: ["topo2"] },
  { id: "fotogram", name: "Fotogrametría digital", short: "Fotogrametría Digital", sem: 4, hours: "3-2-4", credits: 5, prereqIds: ["mat3"] },
  { id: "diag", name: "Diagnóstico del territorio", short: "Diagnóstico del Territorio", sem: 4, hours: "3-2-4", credits: 5, prereqIds: ["geoapl"] },

  // Semestre 5
  { id: "geoestad", name: "Geoestadística", short: "Geoestadística", sem: 5, hours: "3-2-4", credits: 5, prereqIds: ["estad"] },
  { id: "sig2", name: "Sistemas de información geográfico II", short: "SIG II", sem: 5, hours: "3-2-4", credits: 5, prereqIds: ["sig1"] },
  { id: "redesgeo", name: "Redes geodésicas", short: "Redes Geodésicas", sem: 5, hours: "3-2-4", credits: 5, prereqIds: ["geodesia"] },
  { id: "teledet1", name: "Teledetección I", short: "Teledetección I", sem: 5, hours: "3-2-4", credits: 5, prereqIds: ["fisica"] },
  { id: "aeronaves", name: "Aeronaves autónomas y sensores", short: "Drones y Sensores", sem: 5, hours: "3-2-4", credits: 5, prereqIds: ["fotogram"] },

  // Semestre 6
  { id: "agriprec", name: "Agricultura de precisión", short: "Agricultura de Precisión", sem: 6, hours: "3-2-4", credits: 5, prereqIds: ["sig2", "redesgeo"] },
  { id: "ordenter", name: "Ordenamiento territorial", short: "Ordenamiento Territorial", sem: 6, hours: "3-2-4", credits: 5, prereqIds: ["sig2", "diag"] },
  { id: "teledet2", name: "Teledetección II", short: "Teledetección II", sem: 6, hours: "3-2-4", credits: 5, prereqIds: ["teledet1"] },
  { id: "idesp", name: "Infraestructura de datos espaciales", short: "Infraestructura de Datos", sem: 6, hours: "3-2-4", credits: 5, prereqIds: ["sig2"] },
  { id: "conflict", name: "Conflictividad agraria y tierras comunales", short: "Conflictividad Agraria", sem: 6, hours: "3-2-4", credits: 5, prereqIds: ["diag"] },
  { id: "sem1", name: "Seminario de investigación I", short: "Seminario I", sem: 6, hours: "0-8-4", credits: 3, prereqIds: ["metodo", "sig1"] },

  // Semestre 7
  { id: "iageo", name: "Uso de la IA en geomática", short: "IA en Geomática", sem: 7, hours: "3-2-4", credits: 5, prereqIds: ["agriprec", "prog2"] },
  { id: "geoforestal", name: "Geomática para la gestión forestal y monitoreo", short: "Gestión Forestal", sem: 7, hours: "3-2-4", credits: 5, prereqIds: ["ordenter"] },
  { id: "geohidrico", name: "Geomática para la gestión de los recursos hídricos", short: "Recursos Hídricos", sem: 7, hours: "3-2-4", credits: 5, prereqIds: ["ordenter", "teledet2"] },
  { id: "geodesastres", name: "Geomática para la gestión de riesgos a desastres", short: "Riesgos a Desastres", sem: 7, hours: "3-2-4", credits: 5, prereqIds: ["ordenter"] },
  { id: "catastro", name: "Catastro y administración de tierras", short: "Catastro y Tierras", sem: 7, hours: "3-2-4", credits: 5, prereqIds: ["conflict"] },

  // Semestre 8
  { id: "geoambiental", name: "Geomática en evaluación ambiental y monitoreo", short: "Evaluación Ambiental", sem: 8, hours: "3-2-4", credits: 5, prereqIds: ["geoforestal"] },
  { id: "geoarqueo", name: "Geomática en arqueología y urbanismo", short: "Arqueología y Urbanismo", sem: 8, hours: "3-2-4", credits: 5, prereqIds: ["geoforestal"] },
  { id: "admingerencia", name: "Administración y gerencia de proyectos en geomática", short: "Admin. de Proyectos", sem: 8, hours: "3-2-4", credits: 5, prereqIds: ["idesp"] },
  { id: "practica", name: "Práctica en el sector público o privado", short: "Práctica Profesional", sem: 8, hours: "3-2-4", credits: 5, prereqIds: ["catastro"] },
  { id: "sem2", name: "Seminario II", short: "Seminario II", sem: 8, hours: "3-2-4", credits: 5, prereqIds: ["sem1"] },

  // Semestre 9
  { id: "eps", name: "Ejercicio Profesional Supervisado (EPS)", short: "EPS", sem: 9, hours: null, credits: null, prereqIds: [], prereqNote: "Cierre de octavo semestre" },
  { id: "tesis", name: "Tesis de grado", short: "Tesis de Grado", sem: 9, hours: null, credits: null, prereqIds: [], prereqNote: null },
];

const SEMESTER_META = {
  1: { usac: 19, clar: 23 },
  2: { usac: 16, clar: 25 },
  3: { usac: 19, clar: 28 },
  4: { usac: 20, clar: 25 },
  5: { usac: 20, clar: 25 },
  6: { usac: 24, clar: 28 },
  7: { usac: 20, clar: 25 },
  8: { usac: 20, clar: 25 },
  9: { usac: null, clar: null },
};

const TOTAL_COURSES = COURSES.length;
const TOTAL_CLAR = 204;

/* ============================================================
   ESTILOS
   ============================================================ */

const CSS = `
@import url('https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@500;600;700&family=IBM+Plex+Sans:wght@400;500;600&family=IBM+Plex+Mono:wght@400;500;600&display=swap');

.pg-root {
  --bg: #EEF2EA;
  --paper: #FBFBF7;
  --ink: #1E2A22;
  --ink-soft: #5B6B5E;
  --line: #D7DECF;
  --green: #2F5233;
  --green-soft: #4B7A52;
  --blue: #2C6E8E;
  --blue-soft: #DCEBF1;
  --ochre: #B9832E;
  --ochre-soft: #F6E7CE;
  --ring: #1E2A22;

  background: var(--bg);
  color: var(--ink);
  font-family: 'IBM Plex Sans', sans-serif;
  min-height: 100vh;
  padding: 0 0 4rem 0;
  background-image:
    radial-gradient(circle at 10% 8%, rgba(47,82,51,0.06) 0, transparent 45%),
    radial-gradient(circle at 88% 4%, rgba(44,110,142,0.07) 0, transparent 40%);
}

.pg-root * { box-sizing: border-box; }

.pg-mono { font-family: 'IBM Plex Mono', monospace; }
.pg-display { font-family: 'Space Grotesk', sans-serif; }

/* ---------- HERO ---------- */
.pg-hero {
  max-width: 1600px;
  margin: 0 auto;
  padding: 3.2rem clamp(1.5rem, 5vw, 4rem) 2rem;
}
.pg-eyebrow {
  font-family: 'IBM Plex Mono', monospace;
  font-size: 0.72rem;
  letter-spacing: 0.14em;
  text-transform: uppercase;
  color: var(--green-soft);
  display: flex;
  align-items: center;
  gap: 0.5rem;
  margin-bottom: 0.9rem;
}
.pg-eyebrow::before {
  content: "";
  width: 22px;
  height: 1px;
  background: var(--green-soft);
  display: inline-block;
}
.pg-title {
  font-family: 'Space Grotesk', sans-serif;
  font-weight: 700;
  font-size: clamp(1.9rem, 4.4vw, 3.1rem);
  line-height: 1.06;
  color: var(--green);
  margin: 0 0 0.9rem 0;
  letter-spacing: -0.01em;
}
.pg-subtitle {
  max-width: 640px;
  color: var(--ink-soft);
  font-size: 1rem;
  line-height: 1.6;
  margin: 0 0 1.8rem 0;
}
.pg-stats {
  display: flex;
  flex-wrap: wrap;
  gap: 0;
  border-top: 1px solid var(--line);
  border-bottom: 1px solid var(--line);
}
.pg-stat {
  flex: 1 1 130px;
  padding: 0.9rem 1.1rem 0.9rem 0;
  border-right: 1px solid var(--line);
}
.pg-stat:last-child { border-right: none; }
.pg-stat-value {
  font-family: 'Space Grotesk', sans-serif;
  font-weight: 700;
  font-size: 1.5rem;
  color: var(--ink);
}
.pg-stat-label {
  font-size: 0.72rem;
  color: var(--ink-soft);
  text-transform: uppercase;
  letter-spacing: 0.06em;
  margin-top: 0.15rem;
}

/* ---------- TRAIL NAV ---------- */
.pg-trail-wrap {
  position: sticky;
  top: 0;
  z-index: 20;
  background: rgba(238,242,234,0.92);
  backdrop-filter: blur(6px);
  border-bottom: 1px solid var(--line);
}
.pg-trail {
  max-width: 1600px;
  margin: 0 auto;
  padding: 0.7rem clamp(1.5rem, 5vw, 4rem);
  display: flex;
  align-items: center;
  gap: 0.35rem;
  overflow-x: auto;
  scrollbar-width: none;
}
.pg-trail::-webkit-scrollbar { display: none; }
.pg-trail-node {
  font-family: 'IBM Plex Mono', monospace;
  font-size: 0.72rem;
  font-weight: 600;
  color: var(--ink-soft);
  background: var(--paper);
  border: 1px solid var(--line);
  border-radius: 999px;
  padding: 0.32rem 0.65rem;
  cursor: pointer;
  white-space: nowrap;
  transition: all 0.15s ease;
}
.pg-trail-node:hover { border-color: var(--green-soft); color: var(--green); }
.pg-trail-sep {
  width: 10px;
  height: 1px;
  background: var(--line);
  flex-shrink: 0;
}

/* ---------- LEGEND ---------- */
.pg-legend {
  max-width: 1600px;
  margin: 1.6rem auto 0.4rem;
  padding: 0 clamp(1.5rem, 5vw, 4rem);
  display: flex;
  flex-wrap: wrap;
  gap: 1.3rem;
  align-items: center;
  font-size: 0.78rem;
  color: var(--ink-soft);
}
.pg-legend-item { display: flex; align-items: center; gap: 0.45rem; }
.pg-swatch { width: 11px; height: 11px; border-radius: 3px; flex-shrink: 0; }
.pg-swatch.sel { background: var(--paper); border: 2px solid var(--ink); }
.pg-swatch.anc { background: var(--blue); }
.pg-swatch.desc { background: var(--ochre); }
.pg-legend-hint {
  margin-left: auto;
  font-style: italic;
}

/* ---------- SEMESTER SECTION ---------- */
.pg-content {
  max-width: 1600px;
  margin: 0 auto;
  padding: 0 clamp(1.5rem, 5vw, 4rem);
}
.pg-semester {
  padding-top: 2.6rem;
  scroll-margin-top: 4.5rem;
}
.pg-sem-header {
  display: flex;
  align-items: baseline;
  gap: 0.9rem;
  margin-bottom: 1.1rem;
  border-bottom: 2px solid var(--ink);
  padding-bottom: 0.6rem;
}
.pg-sem-number {
  font-family: 'Space Grotesk', sans-serif;
  font-weight: 700;
  font-size: 1.9rem;
  color: var(--green);
  line-height: 1;
}
.pg-sem-title {
  font-family: 'Space Grotesk', sans-serif;
  font-weight: 600;
  font-size: 1.05rem;
  flex: 1;
}
.pg-sem-credits {
  font-family: 'IBM Plex Mono', monospace;
  font-size: 0.72rem;
  color: var(--ink-soft);
  text-align: right;
}

.pg-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(260px, 1fr));
  gap: 1.1rem;
  margin-bottom: 0.4rem;
}

/* ---------- CARD ---------- */
.pg-card {
  background: var(--paper);
  border: 1px solid var(--line);
  border-radius: 10px;
  padding: 0.95rem 1rem 0.85rem;
  cursor: pointer;
  transition: transform 0.15s ease, box-shadow 0.15s ease, border-color 0.15s ease, opacity 0.15s ease;
  position: relative;
}
.pg-card:hover {
  transform: translateY(-2px);
  box-shadow: 0 6px 14px rgba(30,42,34,0.08);
}
.pg-card-top {
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  gap: 0.5rem;
  margin-bottom: 0.5rem;
}
.pg-card-name {
  font-weight: 600;
  font-size: 0.9rem;
  line-height: 1.3;
}
.pg-card-credits {
  font-family: 'IBM Plex Mono', monospace;
  font-size: 0.68rem;
  color: var(--ink-soft);
  background: var(--bg);
  border-radius: 5px;
  padding: 0.15rem 0.4rem;
  flex-shrink: 0;
  white-space: nowrap;
}
.pg-card-hours {
  font-family: 'IBM Plex Mono', monospace;
  font-size: 0.66rem;
  color: var(--ink-soft);
  margin-bottom: 0.55rem;
}
.pg-chip-row {
  display: flex;
  flex-wrap: wrap;
  gap: 0.3rem;
  margin-top: 0.3rem;
}
.pg-chip-label {
  font-size: 0.64rem;
  color: var(--ink-soft);
  text-transform: uppercase;
  letter-spacing: 0.04em;
  margin-right: 0.15rem;
  align-self: center;
}
.pg-chip {
  font-size: 0.68rem;
  background: var(--bg);
  border: 1px solid var(--line);
  border-radius: 999px;
  padding: 0.1rem 0.5rem;
  color: var(--ink);
  cursor: pointer;
}
.pg-chip:hover { border-color: var(--green-soft); }
.pg-chip-none {
  font-size: 0.68rem;
  color: var(--ink-soft);
  font-style: italic;
}

/* card states */
.pg-card.is-selected {
  border-color: var(--ink);
  box-shadow: 0 0 0 2px var(--ink);
  transform: translateY(-2px);
}
.pg-card.is-ancestor {
  border-color: var(--blue);
  background: var(--blue-soft);
}
.pg-card.is-ancestor .pg-card-credits { background: rgba(255,255,255,0.6); }
.pg-card.is-descendant {
  border-color: var(--ochre);
  background: var(--ochre-soft);
}
.pg-card.is-descendant .pg-card-credits { background: rgba(255,255,255,0.6); }
.pg-card.is-dimmed {
  opacity: 0.38;
}

/* ---------- SEMESTRE 9 ---------- */
.pg-summit {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(260px, 1fr));
  gap: 1rem;
}
.pg-summit-card {
  background: var(--green);
  color: var(--paper);
  border-radius: 10px;
  padding: 1.3rem 1.4rem;
}
.pg-summit-card h3 {
  font-family: 'Space Grotesk', sans-serif;
  margin: 0 0 0.4rem 0;
  font-size: 1.05rem;
}
.pg-summit-card p {
  margin: 0;
  font-size: 0.8rem;
  opacity: 0.85;
  font-family: 'IBM Plex Mono', monospace;
}

/* ---------- FOOTER ---------- */
.pg-footer {
  max-width: 1600px;
  margin: 3.5rem auto 0;
  padding: 1.6rem clamp(1.5rem, 5vw, 4rem) 0;
  border-top: 1px solid var(--line);
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  gap: 1rem;
  font-size: 0.76rem;
  color: var(--ink-soft);
}
.pg-footer-socials { display: flex; gap: 1.1rem; font-family: 'IBM Plex Mono', monospace; }
.pg-footer-note { max-width: 480px; line-height: 1.5; }

@media (max-width: 600px) {
  .pg-stat { flex: 1 1 45%; }
  .pg-sem-credits { display: none; }
  .pg-legend-hint { margin-left: 0; width: 100%; }
}
`;

/* ============================================================
   COMPONENTE
   ============================================================ */

export default function PensumGeomatica() {
  const [selectedId, setSelectedId] = useState(null);

  const courseMap = useMemo(() => {
    const m = new Map();
    COURSES.forEach((c) => m.set(c.id, c));
    return m;
  }, []);

  const childrenMap = useMemo(() => {
    const m = new Map();
    COURSES.forEach((c) => {
      c.prereqIds.forEach((pid) => {
        if (!m.has(pid)) m.set(pid, []);
        m.get(pid).push(c.id);
      });
    });
    return m;
  }, []);

  const getAncestors = useCallback(
    (id) => {
      const result = new Set();
      const stack = [...(courseMap.get(id)?.prereqIds || [])];
      while (stack.length) {
        const cur = stack.pop();
        if (!result.has(cur)) {
          result.add(cur);
          const c = courseMap.get(cur);
          if (c) stack.push(...c.prereqIds);
        }
      }
      return result;
    },
    [courseMap]
  );

  const getDescendants = useCallback(
    (id) => {
      const result = new Set();
      const stack = [...(childrenMap.get(id) || [])];
      while (stack.length) {
        const cur = stack.pop();
        if (!result.has(cur)) {
          result.add(cur);
          stack.push(...(childrenMap.get(cur) || []));
        }
      }
      return result;
    },
    [childrenMap]
  );

  const ancestors = useMemo(() => (selectedId ? getAncestors(selectedId) : new Set()), [selectedId, getAncestors]);
  const descendants = useMemo(() => (selectedId ? getDescendants(selectedId) : new Set()), [selectedId, getDescendants]);

  const handleSelect = (id) => {
    setSelectedId((prev) => (prev === id ? null : id));
  };

  const scrollToSemester = (n) => {
    const el = document.getElementById(`pg-sem-${n}`);
    if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  const semesters = [1, 2, 3, 4, 5, 6, 7, 8];

  return (
    <div className="pg-root">
      <style>{CSS}</style>

      {/* HERO */}
      <header className="pg-hero">
        <div className="pg-eyebrow">Nueva carrera · USAC — Facultad de Agronomía</div>
        <h1 className="pg-title">Ingeniero Agrónomo en Geomática y Tecnologías Espaciales</h1>
        <p className="pg-subtitle">
          Pensum completo por semestre, con los prerrequisitos de cada curso. Selecciona cualquier
          curso para trazar su cadena de requisitos previos y los cursos que habilita.
        </p>
        <div className="pg-stats">
          <div className="pg-stat">
            <div className="pg-stat-value">{TOTAL_COURSES}</div>
            <div className="pg-stat-label">Cursos</div>
          </div>
          <div className="pg-stat">
            <div className="pg-stat-value">{TOTAL_CLAR}</div>
            <div className="pg-stat-label">Créditos Clark</div>
          </div>
          <div className="pg-stat">
            <div className="pg-stat-value">4.5</div>
            <div className="pg-stat-label">Años de duración</div>
          </div>
          <div className="pg-stat">
            <div className="pg-stat-value">9</div>
            <div className="pg-stat-label">Semestres</div>
          </div>
          <div className="pg-stat">
            <div className="pg-stat-value">Híbrida</div>
            <div className="pg-stat-label">Modalidad</div>
          </div>
        </div>
      </header>

      {/* TRAIL NAV */}
      <div className="pg-trail-wrap">
        <nav className="pg-trail">
          {[...semesters, 9].map((n, i) => (
            <React.Fragment key={n}>
              <button className="pg-trail-node pg-mono" onClick={() => scrollToSemester(n)}>
                {n === 9 ? "EPS · TESIS" : `SEM ${String(n).padStart(2, "0")}`}
              </button>
              {i < semesters.length && <span className="pg-trail-sep" />}
            </React.Fragment>
          ))}
        </nav>
      </div>

      {/* LEGEND */}
      <div className="pg-legend">
        <div className="pg-legend-item"><span className="pg-swatch sel" /> Curso seleccionado</div>
        <div className="pg-legend-item"><span className="pg-swatch anc" /> Requisito previo</div>
        <div className="pg-legend-item"><span className="pg-swatch desc" /> Curso que habilita</div>
        <div className="pg-legend-hint">Haz clic en un curso para trazar su ruta ↑</div>
      </div>

      <div className="pg-content">
        {semesters.map((n) => {
          const meta = SEMESTER_META[n];
          const courses = COURSES.filter((c) => c.sem === n);
          return (
            <section className="pg-semester" id={`pg-sem-${n}`} key={n}>
              <div className="pg-sem-header">
                <span className="pg-sem-number pg-display">{String(n).padStart(2, "0")}</span>
                <span className="pg-sem-title">Semestre {n}</span>
                <span className="pg-sem-credits pg-mono">
                  {meta.usac} créditos USAC · {meta.clar} créditos CLAR
                </span>
              </div>
              <div className="pg-grid">
                {courses.map((c) => {
                  let stateClass = "";
                  if (selectedId) {
                    if (c.id === selectedId) stateClass = "is-selected";
                    else if (ancestors.has(c.id)) stateClass = "is-ancestor";
                    else if (descendants.has(c.id)) stateClass = "is-descendant";
                    else stateClass = "is-dimmed";
                  }
                  return (
                    <div
                      key={c.id}
                      className={`pg-card ${stateClass}`}
                      onClick={() => handleSelect(c.id)}
                      title={c.name}
                    >
                      <div className="pg-card-top">
                        <span className="pg-card-name">{c.name}</span>
                        <span className="pg-card-credits pg-mono">{c.credits} cr</span>
                      </div>
                      <div className="pg-card-hours pg-mono">USAC {c.hours}</div>
                      <div className="pg-chip-row">
                        {c.prereqIds.length === 0 ? (
                          <span className="pg-chip-none">Sin prerrequisitos</span>
                        ) : (
                          <>
                            <span className="pg-chip-label">Requiere:</span>
                            {c.prereqIds.map((pid) => (
                              <span
                                key={pid}
                                className="pg-chip"
                                onClick={(e) => {
                                  e.stopPropagation();
                                  handleSelect(pid);
                                }}
                              >
                                {courseMap.get(pid)?.short}
                              </span>
                            ))}
                          </>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            </section>
          );
        })}

        {/* SEMESTRE 9 */}
        <section className="pg-semester" id="pg-sem-9">
          <div className="pg-sem-header">
            <span className="pg-sem-number pg-display">09</span>
            <span className="pg-sem-title">Semestre 9 — Cierre de carrera</span>
          </div>
          <div className="pg-summit">
            <div className="pg-summit-card">
              <h3>Ejercicio Profesional Supervisado (EPS)</h3>
              <p>Prerrequisito: cierre de octavo semestre</p>
            </div>
            <div className="pg-summit-card">
              <h3>Tesis de grado</h3>
              <p>Trabajo de graduación</p>
            </div>
          </div>
        </section>
      </div>

      {/* FOOTER */}
      <footer className="pg-footer">
        <div className="pg-footer-note">
          La carrera de Técnico Universitario en Geomática se otorga al aprobar los primeros 6
          semestres más el Seminario de investigación I. Datos tomados del documento oficial de
          presentación de la nueva carrera, Facultad de Agronomía, USAC.
        </div>
        <div className="pg-footer-socials">
          <span>FB: Facultad de Agronomía USAC</span>
          <span>IG: @fausac_gt</span>
          <span>TikTok: @fauasac_gt</span>
        </div>
      </footer>
    </div>
  );
}
