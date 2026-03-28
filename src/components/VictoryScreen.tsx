import { useEffect } from 'react';
import { Star, RotateCcw } from 'lucide-react';
import { playVictorySound } from '../utils/sounds';
import Confetti from './Confetti';

interface VictoryScreenProps {
  score: number;
  onPlayAgain: () => void;
}

function VictoryScreen({ score, onPlayAgain }: VictoryScreenProps) {
  useEffect(() => {
    playVictorySound();
  }, []);

  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-8 relative overflow-hidden">
      <Confetti />

      <div className="text-center space-y-8 z-10">
        <div className="text-8xl font-bold text-white drop-shadow-2xl animate-bounce">
          🎉 YOU WON! 🎉
        </div>

        <div className="flex gap-2 justify-center">
          {[...Array(score)].map((_, index) => (
            <Star
              key={index}
              className="w-20 h-20 fill-yellow-400 text-yellow-400 drop-shadow-xl animate-pulse"
              style={{ animationDelay: `${index * 0.1}s` }}
            />
          ))}
        </div>

        <div className="text-5xl font-bold text-white drop-shadow-lg">
          Amazing Job! 🌟
        </div>

        <button
          onClick={onPlayAgain}
          className="mt-8 bg-gradient-to-r from-green-400 to-blue-500 hover:from-green-500 hover:to-blue-600 text-white font-bold text-3xl px-12 py-6 rounded-full shadow-2xl transform hover:scale-110 transition-all duration-300 flex items-center gap-4 mx-auto"
        >
          <RotateCcw className="w-10 h-10" />
          Play Again!
        </button>
      </div>
    </div>
  );
}

export default VictoryScreen;
