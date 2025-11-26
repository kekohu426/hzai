
import React, { useEffect, useState } from 'react';
import { Word } from '../types';
import { Check, Volume2 } from 'lucide-react';
import { audioService } from '../services/audioService';

interface WordCardProps {
  word: Word;
  isMatched?: boolean;
}

export const WordCard: React.FC<WordCardProps> = ({ word, isMatched = false }) => {
  const [hasPopped, setHasPopped] = useState(false);

  useEffect(() => {
    if (isMatched) {
      setHasPopped(true);
    } else {
      setHasPopped(false);
    }
  }, [isMatched]);

  const handleSpeak = (e: React.MouseEvent) => {
    e.stopPropagation(); // Prevent other interactions if any
    audioService.speak(word.text);
  };

  // Color mapping based on word type
  const getColors = (type: string) => {
    switch (type) {
      case 'noun': return 'bg-orange-50 text-orange-600 border-orange-200';
      case 'verb': return 'bg-blue-50 text-blue-600 border-blue-200';
      case 'adjective': return 'bg-pink-50 text-pink-600 border-pink-200';
      case 'custom': return 'bg-purple-50 text-purple-600 border-purple-200';
      default: return 'bg-gray-50 text-gray-600 border-gray-200';
    }
  };

  const baseStyle = "relative flex flex-col items-center justify-center px-4 py-6 rounded-2xl border-b-4 transition-all duration-500 transform cursor-pointer group select-none";
  const colors = getColors(word.type);
  
  // Dynamic styles based on state
  const activeStyle = isMatched 
    ? `${colors} scale-105 shadow-xl ring-4 ring-green-300 ring-offset-2 !bg-green-100 !text-green-700 !border-green-300`
    : `${colors} shadow-sm hover:scale-105 hover:shadow-md hover:brightness-95`;

  return (
    <div 
      className={`${baseStyle} ${activeStyle}`}
      onClick={handleSpeak}
      role="button"
      aria-label={`朗读 ${word.text}`}
    >
       {isMatched && (
         <div className="absolute -top-3 -right-3 bg-green-500 text-white rounded-full p-1.5 shadow-lg animate-bounce z-10">
           <Check className="w-5 h-5 stroke-[4px]" />
         </div>
       )}
       
       {/* Pinyin */}
       <span className="text-sm md:text-base font-medium opacity-70 mb-1 font-sans tracking-widest min-h-[1.5em]">
         {word.pinyin || '\u00A0'}
       </span>

      <span className={`text-3xl md:text-4xl font-fun font-black tracking-wide ${isMatched ? 'scale-110 transition-transform duration-300' : ''}`}>
        {word.text}
      </span>

      {/* Audio Icon (Shows on hover or always if helpful) */}
      <div className="absolute top-2 right-2 opacity-30 group-hover:opacity-100 transition-opacity">
        <Volume2 className="w-5 h-5" />
      </div>
      
      {/* Type Label */}
      <span className="absolute bottom-2 right-3 text-[10px] uppercase font-bold opacity-40">
        {word.type === 'noun' ? '名词' : word.type === 'verb' ? '动词' : word.type === 'adjective' ? '形容词' : '自选'}
      </span>
    </div>
  );
};
