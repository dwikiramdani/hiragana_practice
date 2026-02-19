'use client';

import { HiraganaCharacter } from '@/types';
import { motion } from 'framer-motion';
import { Volume2, CheckCircle } from 'lucide-react';
import Link from 'next/link';
import { useProgress } from '@/lib/hooks/useProgress';

interface CharacterCardProps {
  character: HiraganaCharacter;
  showDetails?: boolean;
  size?: 'sm' | 'md' | 'lg';
}

export default function CharacterCard({ character, showDetails = false, size = 'md' }: CharacterCardProps) {
  const { progress, markCharacterMastered } = useProgress();
  const isMastered = progress.masteredCharacters.includes(character.id);

  const sizes = {
    sm: 'w-20 h-24 text-2xl',
    md: 'w-28 h-32 text-3xl',
    lg: 'w-40 h-44 text-5xl',
  };

  const handleMasteryToggle = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    markCharacterMastered(character.id);
  };

  const playAudio = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
  };

  return (
    <Link href={`/character/${character.id}`}>
      <motion.div
        whileHover={{ scale: 1.05, y: -5 }}
        whileTap={{ scale: 0.98 }}
        className={`
          ${sizes[size]}
          bg-white rounded-2xl shadow-sm border-2 border-gray-100
          flex flex-col items-center justify-center gap-2
          cursor-pointer transition-all duration-200
          hover:shadow-lg hover:border-[#F8C8DC]
          relative
        `}
      >
        {isMastered && (
          <div className="absolute top-2 right-2">
            <CheckCircle size={20} className="text-[#A3D9A5]" />
          </div>
        )}
        
        <span className="japanese text-[#333]">{character.character}</span>
        
        <span className="text-gray-500 font-medium">{character.romaji}</span>

        {showDetails && (
          <div className="text-center mt-2">
            <p className="text-xs text-gray-400">{character.exampleWord}</p>
            <p className="text-xs text-gray-400">{character.exampleMeaning}</p>
          </div>
        )}
      </motion.div>
    </Link>
  );
}
