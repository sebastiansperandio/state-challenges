// DESAFÍO 1 — Estado numérico
//
// El JSX y los estilos ya están listos. Tu tarea es solo manejar el ESTADO:
//   - Guardar el puntaje (arranca en 0).
//   - "+10 puntos" → suma 10.
//   - "-5 puntos" → resta 5 (sin permitir valores negativos).
//   - "Reiniciar" → vuelve a 0.
import { useState } from "react";

function PuntajeJuego() {
	const [puntaje, setPuntaje] = useState(0);
  return (
    <div className="card">
      <p style={{ fontSize: "2rem", margin: "0 0 12px" }}>
        Puntaje: <strong>{puntaje}</strong>
      </p>
      <div style={{ display: "flex", gap: "8px" }}>
        

        <button 
			onClick={ () => setPuntaje(puntaje + 10) }
		> 
			+10 puntos
		</button>
        
		<button 
			onClick={() => setPuntaje( Math.max( 0 , puntaje - 5 ) ) }
		> 
			-5 puntos
		</button>
        
		<button 
			onClick={() => setPuntaje(0)}
		> 
			Reiniciar
		</button>
      </div>
    </div>
  );
}

export default PuntajeJuego;
