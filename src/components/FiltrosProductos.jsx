// DESAFÍO 7 — Completá los TODOs.
//
// Este componente tiene una lista FIJA de productos.
// Tu tarea: implementar 3 estados INDEPENDIENTES y filtrar la lista en vivo.
//
// Estados:
//   - categoria       (string) → "todas" | "remera" | "pantalon" | "zapatilla"
//   - precioMax       (number) → 0..200
//   - soloEnStock     (boolean)
//
// Filtros (todos juntos):
//   - Mostrar solo productos cuya categoría coincida (o "todas" muestra todo).
//   - Mostrar solo productos con precio <= precioMax.
//   - Si soloEnStock es true, ocultar los que no tienen stock.

const productos = [
  {
    id: 1,
    nombre: "Remera blanca",
    categoria: "remera",
    precio: 25,
    stock: true,
  },
  {
    id: 2,
    nombre: "Remera negra",
    categoria: "remera",
    precio: 30,
    stock: false,
  },
  {
    id: 3,
    nombre: "Pantalón jean",
    categoria: "pantalon",
    precio: 80,
    stock: true,
  },
  {
    id: 4,
    nombre: "Pantalón cargo",
    categoria: "pantalon",
    precio: 95,
    stock: true,
  },
  {
    id: 5,
    nombre: "Zapatilla running",
    categoria: "zapatilla",
    precio: 150,
    stock: false,
  },
  {
    id: 6,
    nombre: "Zapatilla urbana",
    categoria: "zapatilla",
    precio: 120,
    stock: true,
  },
];

function FiltrosProductos() {
  // TODO 1: declarar los 3 estados (categoria, precioMax, soloEnStock)

  // TODO 2: calcular la lista filtrada en base a los 3 estados
  const productosFiltrados = productos; // ← reemplazar esto

  return (
    <div className="card">
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          gap: "10px",
          marginBottom: "12px",
        }}
      >
        <label>
          Categoría:{" "}
          <select /* TODO 3: value + onChange */>
            <option value="todas">Todas</option>
            <option value="remera">Remera</option>
            <option value="pantalon">Pantalón</option>
            <option value="zapatilla">Zapatilla</option>
          </select>
        </label>

        <label>
          Precio máximo: ${/* TODO 4: mostrar precioMax */}
          <input
            type="range"
            min="0"
            max="200"
            // TODO 5: value + onChange
            style={{ marginLeft: "8px" }}
          />
        </label>

        <label>
          <input
            type="checkbox"
            // TODO 6: checked + onChange
          />{" "}
          Solo productos en stock
        </label>
      </div>

      <ul style={{ paddingLeft: "16px", margin: 0 }}>
        {productosFiltrados.map((p) => (
          <li key={p.id}>
            {p.nombre} — ${p.precio} {p.stock ? "✅" : "❌ sin stock"}
          </li>
        ))}
      </ul>
      {productosFiltrados.length === 0 && (
        <p style={{ color: "#888", marginTop: "8px" }}>
          No hay productos que coincidan.
        </p>
      )}
    </div>
  );
}

export default FiltrosProductos;
