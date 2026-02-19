import "./App.css";
import Grid from "./components/Grid/Grid";

function App() {
  return (
    <main className="app-shell">
      <section className="app-panel">
        <h1 className="app-title"> Tic Tac Toe</h1>
        <p className="app-subtitle">match simulator</p>
        <Grid numberOfCards={9} />
      </section>
    </main>
  );
}

export default App;
