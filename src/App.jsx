import "./App.css";
import PuntajeJuego from "./components/PuntajeJuego";
import TweetCompositor from "./components/TweetCompositor";
import AcordionItem from "./components/AcordionItem";
import ListaInvitados from "./components/ListaInvitados";
import FichaContacto from "./components/FichaContacto";
import PanelCalificaciones from "./components/PanelCalificaciones";
import FiltrosProductos from "./components/FiltrosProductos";

function App() {
  return (
    <main
      style={{
        maxWidth: "720px",
        margin: "0 auto",
        padding: "24px",
        fontFamily: "sans-serif",
      }}
    >
      <h1>💪 State — Desafíos</h1>

      {/* ── Desafío 1 ── */}
      <section>
        <h2>Desafío 1 — Estado numérico</h2>
        <p style={{ color: "#555" }}>
          Abrí <code>PuntajeJuego.jsx</code> e implementá un marcador de
          puntaje. Tiene que mostrar el puntaje actual y tener 3 botones:
          <strong> +10 puntos</strong>, <strong>-5 puntos</strong> y{" "}
          <strong>Reiniciar</strong>. El puntaje arranca en 0 y no debería poder
          ser negativo.
        </p>
        <PuntajeJuego />
      </section>

      <hr />

      {/* ── Desafío 2 ── */}
      <section>
        <h2>Desafío 2 — Input controlado + contador</h2>
        <p style={{ color: "#555" }}>
          Abrí <code>TweetCompositor.jsx</code> e implementá un compositor de
          tweets. Tiene que tener un <code>textarea</code> donde el usuario
          escriba, mostrar cuántos caracteres lleva escritos, y un máximo de{" "}
          <strong>140</strong>. Si se pasa, el contador se pone en rojo.
        </p>
		<TweetCompositor />
      </section>

      <hr />

      {/* ── Desafío 3 ── */}
      <section>
        <h2>Desafío 3 — Estado booleano (toggle)</h2>
        <p style={{ color: "#555" }}>
          Abrí <code>AcordionItem.jsx</code> y completá el TODO. El componente
          recibe una <code>pregunta</code> y una <code>respuesta</code> por
          props, pero el estado "abierto/cerrado" lo maneja él mismo. Al
          clickear la pregunta, se muestra/oculta la respuesta.
        </p>
        <AcordionItem
          pregunta="¿Qué es React?"
          respuesta="React es una biblioteca de JavaScript para construir interfaces de usuario basadas en componentes."
        />
        <AcordionItem
          pregunta="¿Qué es un hook?"
          respuesta="Un hook es una función especial que te permite 'engancharte' a features de React como el estado o el ciclo de vida."
        />
        <AcordionItem
          pregunta="¿Para qué sirve useState?"
          respuesta="Te permite agregar estado local a un componente funcional."
        />
      </section>

      <hr />

      {/* ── Desafío 4 ── */}
      <section>
        <h2>Desafío 4 — Estado con array</h2>
        <p style={{ color: "#555" }}>
          Abrí <code>ListaInvitados.jsx</code> e implementá una lista de
          invitados a una fiesta. Tiene que tener un input para escribir el
          nombre, un botón "Invitar" que lo agrega a la lista, y un botón al
          lado de cada invitado para sacarlo. Mostrá también cuántos invitados
          hay en total.
        </p>
        <ListaInvitados />
      </section>

      <hr />

      {/* ── Desafío 5 ── */}
      <section>
        <h2>Desafío 5 — Estado con objeto</h2>
        <p style={{ color: "#555" }}>
          Abrí <code>FichaContacto.jsx</code> y completá el TODO. El formulario
          tiene tres campos (<code>nombre</code>, <code>email</code>,{" "}
          <code>telefono</code>) y tenés que guardarlos en un{" "}
          <strong>único</strong> objeto de estado. Mostrá debajo del formulario
          una "vista previa" de la ficha en vivo.
        </p>
        <FichaContacto />
      </section>

      <hr />

      {/* ── Desafío 6 ── */}
      <section>
        <h2>Desafío 6 — Estado derivado</h2>
        <p style={{ color: "#555" }}>
          Abrí <code>PanelCalificaciones.jsx</code> e implementá un panel de
          notas. El usuario agrega notas (números del 1 al 10) a una lista, y el
          panel muestra el <strong>promedio</strong>, la{" "}
          <strong>nota más alta</strong> y la <strong>nota más baja</strong>.
          Esos tres valores se calculan a partir de la lista — NO crees un{" "}
          <code>useState</code> para cada uno.
        </p>
        <PanelCalificaciones />
      </section>

      <hr />

      {/* ── Desafío 7 ── */}
      <section>
        <h2>Desafío 7 — Múltiples estados independientes</h2>
        <p style={{ color: "#555" }}>
          Abrí <code>FiltrosProductos.jsx</code> y completá los TODOs. El
          componente tiene una lista fija de productos. Tu tarea es manejar 3
          estados independientes:
          <strong> categoría seleccionada</strong>,{" "}
          <strong>precio máximo</strong> y<strong> solo en stock</strong>. La
          lista mostrada debe filtrarse en vivo según esos 3 controles.
        </p>
        <FiltrosProductos />
      </section>
    </main>
  );
}

export default App;
