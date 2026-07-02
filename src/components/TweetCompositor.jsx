// DESAFÍO 2 — Input controlado + contador
//
// El JSX y los estilos ya están listos. Tu tarea es solo manejar el ESTADO:
//   - Guardar el texto que el usuario escribe.
//   - Mostrar abajo "X / 140 caracteres" donde X es la cantidad real de caracteres.
//   - Si supera 140, mostrar el contador en rojo.
//
// Pista: el input es "controlado" cuando su atributo value sale del estado
// y su onChange actualiza el estado.
import { useState } from 'react'

function TweetCompositor() {
	const [texto, setTexto] = useState('')
	const textLength = texto.length

	return (
		<div className="card">
			<textarea
				value={texto}
				placeholder="¿Qué está pasando?"
				rows={4}
				style={{ width: '100%', padding: '8px', boxSizing: 'border-box' }}
				onChange={(e) => setTexto(e.target.value) }
			/>
			
			<p style={{color: textLength > 140 ? 'red' : '#555', margin: '8px 0 0'}}
			>
				{textLength} / 140 caracteres
			</p>
		</div>
	)
}

export default TweetCompositor
