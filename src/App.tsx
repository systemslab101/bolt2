import { useState } from 'react';
import MatchingGame from './components/MatchingGame';
import VictoryScreen from './components/VictoryScreen';

function App() {
  const [gameWon, setGameWon] = useState(false);
  const [score, setScore] = useState(0);

  const handleWin = (finalScore: number) => {
    setGameWon(true);
    setScore(finalScore);
  };

  const handlePlayAgain = () => {
    setGameWon(false);
    setScore(0);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-pink-300 via-purple-300 to-blue-300">
      {!gameWon ? (
        <MatchingGame onWin={handleWin} />
      ) : (
        <VictoryScreen score={score} onPlayAgain={handlePlayAgain} />
      )}
    </div>
  );
}

export default App;
