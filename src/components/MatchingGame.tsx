import { useState, useEffect } from 'react';
import { Star, Check } from 'lucide-react';
import { playCorrectSound, playIncorrectSound } from '../utils/sounds';

interface Pair {
  id: number;
  word: string;
  image: string;
  color: string;
}

interface MatchingGameProps {
  onWin: (score: number) => void;
}

const pairs: Pair[] = [
  { id: 1, word: 'Apple', image: '🍎', color: 'bg-red-400' },
  { id: 2, word: 'Ruler', image: '📏', color: 'bg-yellow-400' },
  { id: 3, word: 'Chair', image: '🪑', color: 'bg-blue-400' },
  { id: 4, word: 'School', image: '🏫', color: 'bg-green-400' },
  { id: 5, word: 'Book', image: '📖', color: 'bg-orange-400' },
  { id: 6, word: 'Broom', image: '🧹', color: 'bg-pink-400' },
];

function MatchingGame({ onWin }: MatchingGameProps) {
  const [images, setImages] = useState<Pair[]>([]);
  const [words, setWords] = useState<Pair[]>([]);
  const [matched, setMatched] = useState<number[]>([]);
  const [draggedImage, setDraggedImage] = useState<Pair | null>(null);
  const [stars, setStars] = useState(0);

  useEffect(() => {
    const shuffledWords = [...pairs].sort(() => Math.random() - 0.5);
    setImages([...pairs]);
    setWords(shuffledWords);
  }, []);

  useEffect(() => {
    if (matched.length === 6) {
      setTimeout(() => {
        onWin(stars);
      }, 800);
    }
  }, [matched.length, stars, onWin]);

  const handleDragStart = (image: Pair) => {
    setDraggedImage(image);
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
  };

  const handleDrop = (targetWord: Pair) => {
    if (!draggedImage) return;

    if (draggedImage.id === targetWord.id) {
      playCorrectSound();
      setMatched([...matched, draggedImage.id]);
      setStars(stars + 1);
    } else {
      playIncorrectSound();
    }
    setDraggedImage(null);
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-8">
      <div className="mb-12 flex gap-4">
        {[...Array(6)].map((_, index) => (
          <div
            key={index}
            className={`transition-all duration-500 ${
              index < stars ? 'scale-110' : 'scale-100'
            }`}
          >
            {index < stars ? (
              <Star className="w-16 h-16 fill-yellow-400 text-yellow-400 drop-shadow-lg animate-pulse" />
            ) : (
              <Star className="w-16 h-16 text-white opacity-40" />
            )}
          </div>
        ))}
      </div>

      <div className="flex gap-16 items-center">
        <div className="flex flex-col gap-6">
          {images.map((pair) => (
            <div
              key={pair.id}
              draggable={!matched.includes(pair.id)}
              onDragStart={() => handleDragStart(pair)}
              className={`${pair.color} ${
                matched.includes(pair.id) ? 'opacity-30 cursor-not-allowed' : 'cursor-grab active:cursor-grabbing hover:scale-110'
              } text-white font-bold text-5xl px-12 py-6 rounded-2xl shadow-2xl transition-all duration-300 select-none w-32 h-32 flex items-center justify-center`}
            >
              {pair.image}
            </div>
          ))}
        </div>

        <div className="text-6xl font-bold text-white drop-shadow-lg">
          ↔️
        </div>

        <div className="flex flex-col gap-6">
          {words.map((pair) => (
            <div
              key={pair.id}
              onDragOver={handleDragOver}
              onDrop={() => handleDrop(pair)}
              className={`${
                matched.includes(pair.id)
                  ? pair.color
                  : 'bg-white border-4 border-dashed border-gray-300'
              } ${
                matched.includes(pair.id) ? 'text-white' : 'text-gray-700'
              } font-bold text-2xl px-8 py-6 rounded-2xl shadow-2xl transition-all duration-300 w-48 h-32 flex items-center justify-center relative`}
            >
              {matched.includes(pair.id) && (
                <Check className="absolute right-4 top-4 w-8 h-8" />
              )}
              {pair.word}
            </div>
          ))}
        </div>
      </div>

      <div className="mt-12 text-3xl font-bold text-white drop-shadow-lg">
        Match images to words! 🎯
      </div>
    </div>
  );
}

export default MatchingGame;
