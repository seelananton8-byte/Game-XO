import { useState } from "react"
import Greetings from "./components/Greetings";

function App() {
  const [board, setBoard] = useState(Array(9).fill(""))
  const [isXTurn, setIsXTurn] = useState(true)
  const [winner, setWinner] = useState(null)

  const winningMethods = [
    [0, 1, 2],
    [3, 4, 5],
    [6, 7, 8],
    [0, 3, 6],
    [1, 4, 7],
    [2, 5, 8],
    [0, 4, 8],
    [2, 4, 6],
  ];

  const checkWinner = (board) => {
    for (let pattern of winningMethods) {
      const [a, b, c] = pattern;

      if (
        board[a] &&
        board[a] === board[b] &&
        board[a] === board[c]
      ) {
        return board[a];
      }
    }
    return null;
  };

  const handleClick = (index) => {
    if (board[index] !== "" || winner) return;

    const newBoard = [...board];
    newBoard[index] = isXTurn ? "X" : "O";

    const gameWinner = checkWinner(newBoard);

    setBoard(newBoard);

    if (gameWinner) {
      setWinner(gameWinner);
    } else {
      setIsXTurn(!isXTurn);
    }
  }

  const resetGame = () => {
    setBoard(Array(9).fill(""));
    setIsXTurn(true);
    setWinner(null);
  }

  return (
    <div className="game">
      <div>
        <Greetings/>
      </div>
      <h2>XO Game</h2>

      {winner ? (
        <h3> You are a Winner {winner}</h3>
      ) : (
        <h3>Turn: {isXTurn ? "X" : "O"}</h3>
      )}

      <div className="board">
        {board.map((value, index) => (
          <button
            key={index}
            className="box"
            onClick={() => handleClick(index)}
          >
            {value}
          </button>
        ))}
      </div>

      <button className="reset" onClick={resetGame}>
        Reset Game
      </button>
    </div>
  )
}
export default App