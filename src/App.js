import React, { useState } from "react";
import "./App.css";

const choices = ["Rock", "Paper", "Scissors"];

function App() {
  const [playerName, setPlayerName] = useState("");
  const [playerChoice, setPlayerChoice] = useState("");
  const [computerChoice, setComputerChoice] = useState("");
  const [result, setResult] = useState("");
  const [score, setScore] = useState({ wins: 0, losses: 0, ties: 0 });
  const [gameLog, setGameLog] = useState([]);

  const handlePlay = (choice) => {
    const computer = choices[Math.floor(Math.random() * 3)];
    setPlayerChoice(choice);
    setComputerChoice(computer);

    let outcome = "";

    if (choice === computer) {
      outcome = "tie";
      setScore((prev) => ({ ...prev, ties: prev.ties + 1 }));
    } else if (
      (choice === "Rock" && computer === "Scissors") ||
      (choice === "Paper" && computer === "Rock") ||
      (choice === "Scissors" && computer === "Paper")
    ) {
      outcome = "win";
      setScore((prev) => ({ ...prev, wins: prev.wins + 1 }));
    } else {
      outcome = "loss";
      setScore((prev) => ({ ...prev, losses: prev.losses + 1 }));
    }

    const roundResult = `${playerName || "You"} chose ${choice}, computer chose ${computer} — ${outcome.toUpperCase()}`;
    setGameLog((prev) => [roundResult, ...prev]);
    setResult(outcome);
  };

  return (
    <div className="App">
      <h1>Rock, Paper, Scissors</h1>

      <div>
        <input
          type="text"
          placeholder="Enter your name"
          value={playerName}
          onChange={(e) => setPlayerName(e.target.value)}
        />
      </div>

      <h2>Choose your move:</h2>
      {choices.map((choice) => (
        <button key={choice} onClick={() => handlePlay(choice)}>
          {choice}
        </button>
      ))}

      {result && (
        <div style={{ marginTop: "20px" }}>
          <h3>Result: {result.toUpperCase()}</h3>
          <p>{playerName || "You"} picked {playerChoice}, Computer picked {computerChoice}</p>
        </div>
      )}

      <div style={{ marginTop: "20px" }}>
        <h3>Scoreboard</h3>
        <p>Wins: {score.wins} | Losses: {score.losses} | Ties: {score.ties}</p>
      </div>

      <div style={{ marginTop: "20px" }}>
        <h3>Game Log</h3>
        <ul>
          {gameLog.map((log, index) => (
            <li key={index}>{log}</li>
          ))}
        </ul>
      </div>
    </div>
  );
}

export default App;
