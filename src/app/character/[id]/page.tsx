'use client';

import { motion } from 'framer-motion';
import { useParams, useRouter } from 'next/navigation';
import Link from 'next/link';
import Card from '@/components/ui/Card';
import Button from '@/components/ui/Button';
import { useProgress } from '@/lib/hooks/useProgress';
import { getCharacterById, getAllGroups } from '@/lib/data/hiragana';
import { ArrowLeft, Volume2, CheckCircle, PenTool, ArrowRight, ArrowRightLeft } from 'lucide-react';

export default function CharacterPage() {
  const params = useParams();
  const router = useRouter();
  const characterId = params.id as string;
  const { progress, markCharacterMastered, addXp } = useProgress();
  
  const character = getCharacterById(characterId);
  
  if (!character) {
    return (
      <div className="min-h-screen bg-[#FAFAFA] pt-24 pb-12 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-2xl font-bold text-[#333] mb-4">Character not found</h1>
          <Link href="/lessons">
            <Button>Back to Lessons</Button>
          </Link>
        </div>
      </div>
    );
  }

  const isMastered = progress.masteredCharacters.includes(character.id);
  const groups = getAllGroups();
  const currentIndex = groups.findIndex(g => g.id === character.group);
  const currentGroup = groups[currentIndex];
  const charIndex = currentGroup?.characters.findIndex(c => c.id === character.id) ?? -1;
  const nextChar = currentGroup?.characters[charIndex + 1];
  const prevChar = currentGroup?.characters[charIndex - 1];

  const handleMastery = () => {
    if (!isMastered) {
      markCharacterMastered(character.id);
      addXp(10);
    }
  };

  const playAudio = () => {
    console.log('Playing audio for:', character.character);
  };

  return (
    <div className="min-h-screen bg-[#FAFAFA] pt-24 pb-12 px-4">
      <div className="max-w-2xl mx-auto">
        {/* Back Link */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <Link 
            href={`/lessons/${character.group}`}
            className="inline-flex items-center gap-2 text-gray-500 hover:text-[#333] mb-6"
          >
            <ArrowLeft size={18} /> Back to {currentGroup?.name}
          </Link>
        </motion.div>

        {/* Character Display */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="text-center mb-8"
        >
          <Card className="py-12">
            {/* Character */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="mb-8"
            >
              <div className="relative inline-block">
                <span className="japanese text-[120px] leading-none text-[#333]">
                  {character.character}
                </span>
                {isMastered && (
                  <motion.div 
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    className="absolute -top-2 -right-2"
                  >
                    <CheckCircle size={32} className="text-[#A3D9A5]" />
                  </motion.div>
                )}
              </div>
            </motion.div>

            {/* Romaji */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="mb-6"
            >
              <p className="text-3xl font-bold text-[#333]">{character.romaji}</p>
            </motion.div>

            {/* Actions */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="flex items-center justify-center gap-4 mb-8"
            >
              <Button variant="secondary" onClick={playAudio} className="gap-2">
                <Volume2 size={20} /> Listen
              </Button>
              
              <Button 
                variant={isMastered ? 'secondary' : 'accent'} 
                onClick={handleMastery}
                className="gap-2"
              >
                <CheckCircle size={20} />
                {isMastered ? 'Mastered!' : 'Mark as Mastered'}
              </Button>
            </motion.div>
          </Card>
        </motion.div>

        {/* Example Word */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
        >
          <Card className="mb-6">
            <h3 className="text-lg font-bold text-[#333] mb-4">Example Word</h3>
            <div className="flex items-center justify-between">
              <div>
                <p className="japanese text-2xl text-[#333] mb-1">{character.exampleWord}</p>
                <p className="text-gray-500">{character.exampleMeaning}</p>
              </div>
              <Button variant="ghost" onClick={playAudio}>
                <Volume2 size={20} />
              </Button>
            </div>
          </Card>
        </motion.div>

        {/* Practice & Quiz */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="grid grid-cols-2 gap-4 mb-6"
        >
          <Link href={`/practice?char=${character.id}`}>
            <Card hover className="text-center py-6">
              <PenTool size={32} className="mx-auto mb-2 text-[#5C7AEA]" />
              <p className="font-semibold text-[#333]">Practice Writing</p>
            </Card>
          </Link>
          
          <Link href={`/quiz?char=${character.id}`}>
            <Card hover className="text-center py-6">
              <div className="w-8 h-8 mx-auto mb-2 rounded-lg bg-[#B8EAD9] flex items-center justify-center">
                <span className="text-lg">?</span>
              </div>
              <p className="font-semibold text-[#333]">Quick Quiz</p>
            </Card>
          </Link>
        </motion.div>

        {/* Navigation */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
          className="flex items-center justify-between"
        >
          {prevChar ? (
            <Link href={`/character/${prevChar.id}`}>
              <Button variant="ghost" className="gap-2">
                <ArrowLeft size={18} />
                <span className="hidden sm:inline">{prevChar.character}</span>
              </Button>
            </Link>
          ) : (
            <div />
          )}

          {nextChar ? (
            <Link href={`/character/${nextChar.id}`}>
              <Button variant="ghost" className="gap-2">
                <span className="hidden sm:inline">{nextChar.character}</span>
                <ArrowRight size={18} />
              </Button>
            </Link>
          ) : (
            <Link href={`/lessons/${character.group}`}>
              <Button variant="secondary" className="gap-2">
                Back to Lesson
              </Button>
            </Link>
          )}
        </motion.div>
      </div>
    </div>
  );
}
