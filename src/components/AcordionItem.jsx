// DESAFÍO 3 — Completá el TODO.
//
// Props:
//   - pregunta  (string)
//   - respuesta (string)
//
// Estado local:
//   - "abierto" (boolean). Arranca cerrado (false).
//
// Comportamiento:
//   - Al clickear la pregunta, alternar "abierto".
//   - Si "abierto" es true → mostrar la respuesta.
//   - Si "abierto" es false → ocultarla.
//   - El triángulo a la izquierda debería rotar / cambiar (▶ cuando cerrado, ▼ cuando abierto).

function AcordionItem({ pregunta, respuesta }) {
  // TODO 1: declarar el estado "abierto" con useState

  // TODO 2: implementar el handler que alterna el estado

  return (
    <div className="card" style={{ marginBottom: "8px" }}>
      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: "8px",
          cursor: "pointer",
          userSelect: "none",
        }}
        // TODO 3: agregar el onClick que alterna "abierto"
      >
        <span>
          {/* TODO 4: mostrar ▼ si está abierto, ▶ si está cerrado */}
        </span>
        <strong>{pregunta}</strong>
      </div>

      {/* TODO 5: si "abierto" es true, mostrar la respuesta */}
    </div>
  );
}

export default AcordionItem;
