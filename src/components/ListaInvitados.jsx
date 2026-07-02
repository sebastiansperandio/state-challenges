// DESAFÍO 4 — Estado con array
//
// El JSX y los estilos ya están listos. Tu tarea es solo manejar el ESTADO:
//   - Guardar el texto del input (input controlado).
//   - Guardar la lista de invitados (array).
//   - "Invitar" → agregar el nombre a la lista (no agregar vacíos / espacios en blanco).
//   - "❌" al lado de cada invitado → sacarlo de la lista.
//   - Mostrar el contador total arriba.
//
// Pista importante: NUNCA mutar el array. Para agregar usá [...invitados, nuevo],
// para sacar usá invitados.filter(...).

function ListaInvitados() {
	// TODO 1: declarar el estado "nombre" (string del input)
	// TODO 2: declarar el estado "invitados" (array)

	// TODO 3: implementar agregar() y quitar(indice)

	return (
		<div className="card">
			<p style={{ marginTop: 0 }}>
				Invitados: <strong>{/* TODO 4: mostrar la cantidad */} 0</strong>
			</p>

			<div style={{ display: 'flex', gap: '8px', marginBottom: '12px' }}>
				<input
					// TODO 5: value + onChange (input controlado)
					placeholder="Nombre del invitado"
					style={{ flex: 1, padding: '6px 10px' }}
				/>
				<button /* TODO 6: onClick={agregar} */>Invitar</button>
			</div>

			<ul style={{ paddingLeft: '16px', margin: 0 }}>
				{/* TODO 7: recorrer "invitados" con .map() y mostrar cada uno con su botón ❌ */}
				<li style={{ marginBottom: '4px' }}>
					Nombre de ejemplo
					<button style={{ marginLeft: '8px', cursor: 'pointer' }}>❌</button>
				</li>
			</ul>
		</div>
	)
}

export default ListaInvitados
