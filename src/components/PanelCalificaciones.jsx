// DESAFÍO 6 — Estado derivado
//
// El JSX y los estilos ya están listos. Tu tarea es manejar el ESTADO y los
// VALORES DERIVADOS:
//   - Guardar el input actual (string) y la lista de notas (array de números).
//   - "Agregar nota" → meter el número (1-10) al array, limpiar el input.
//   - Mostrar la lista debajo del input.
//   - Calcular y mostrar: promedio, nota más alta, nota más baja.
//
// ⚠️ "Estado derivado":
//   El promedio, el máximo y el mínimo NO son estado.
//   Se CALCULAN a partir del array de notas en cada render.
//   No uses useState para ellos.
//
// Si la lista está vacía, mostrá "—" en los 3 valores.

function PanelCalificaciones() {
	// TODO 1: declarar el estado "nota" (string del input)
	// TODO 2: declarar el estado "notas" (array de números)

	// TODO 3: implementar agregar()

	// TODO 4: calcular los valores derivados (promedio, masAlta, masBaja)

	return (
		<div className="card">
			<div style={{ display: 'flex', gap: '8px', marginBottom: '12px' }}>
				<input
					type="number"
					min="1"
					max="10"
					// TODO 5: value + onChange
					placeholder="Nota (1-10)"
					style={{ padding: '6px 10px', width: '120px' }}
				/>
				<button /* TODO 6: onClick={agregar} */>Agregar nota</button>
			</div>

			<p style={{ margin: '4px 0' }}>
				Notas: {/* TODO 7: mostrar las notas separadas por coma (o "vacío") */}
			</p>

			<div style={{ display: 'flex', gap: '16px', marginTop: '12px' }}>
				<div>📊 Promedio: <strong>{/* TODO 8 */} —</strong></div>
				<div>⬆️ Más alta: <strong>{/* TODO 9 */} —</strong></div>
				<div>⬇️ Más baja: <strong>{/* TODO 10 */} —</strong></div>
			</div>
		</div>
	)
}

export default PanelCalificaciones
