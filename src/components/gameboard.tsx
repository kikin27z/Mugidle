import "../styles/board.css"
import RowAttempt from "./row-attempt";

const GameBoard = () => {
  const attemps = 6;
  return (
    <section className='gameboard'>
      {Array.from({ length: attemps }, (item, index) => (
        <RowAttempt key={index}/>
      ))}
    </section>
  )
}

export default GameBoard