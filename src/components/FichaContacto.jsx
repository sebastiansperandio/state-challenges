// DESAFÍO 5 — Completá el TODO.
//
// Tu tarea:
//   - Guardar los 3 campos (nombre, email, telefono) en UN SOLO objeto de estado.
//   - Cada input debe ser controlado.
//   - Debajo del formulario hay una "vista previa" que debe mostrar los valores actuales en vivo.
//
// Pista: para actualizar un solo campo del objeto, usá spread:
//   setFicha({ ...ficha, [campoQueCambia]: nuevoValor })
//
// Bonus: ¿podés escribir UNA sola función handleChange que sirva para los 3 inputs,
// en lugar de tres funciones distintas? (mirá el atributo name de los inputs)

function FichaContacto() {
  // TODO 1: declarar el estado "ficha" como un objeto con nombre, email y telefono vacíos

  // TODO 2: implementar el/los handlers que actualizan ficha

  return (
    <div className="card">
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          gap: "8px",
          marginBottom: "12px",
        }}
      >
        <input
          name="nombre"
          placeholder="Nombre"
          // TODO 3: value + onChange
          style={{ padding: "6px 10px" }}
        />
        <input
          name="email"
          placeholder="Email"
          // TODO 4: value + onChange
          style={{ padding: "6px 10px" }}
        />
        <input
          name="telefono"
          placeholder="Teléfono"
          // TODO 5: value + onChange
          style={{ padding: "6px 10px" }}
        />
      </div>

      <div
        style={{ background: "#f8fafc", padding: "10px", borderRadius: "6px" }}
      >
        <strong>Vista previa:</strong>
        {/* TODO 6: mostrar nombre, email y telefono actuales */}
      </div>
    </div>
  );
}

export default FichaContacto;
