import './App.css'
import GameBoard from './components/gameboard';
import KeyBoard from './components/key-board';
const App = () => {
  return (
    <main className='container'>
      <header className="mugi-header">
        <img className="mugi" src="mugi.png" alt="Jolly roger Mugiwaras" />
        <h1>Mugi D.le</h1>
      </header>
      <section>
        <GameBoard />
        <KeyBoard />
      </section>
      <footer className='footer'>
        <p>Made by José Karim Franco Valencia</p>
      </footer>
    </main>
  );
}

export default App