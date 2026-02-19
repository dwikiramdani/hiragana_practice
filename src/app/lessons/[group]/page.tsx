'use client';

import { motion } from 'framer-motion';
import { useParams } from 'next/navigation';
import Link from 'next/link';
import Card from '@/components/ui/Card';
import Button from '@/components/ui/Button';
import CharacterCard from '@/components/features/CharacterCard';
import { useProgress } from '@/lib/hooks/useProgress';
import { getGroupById } from '@/lib/data/hiragana';
import { ArrowLeft, CheckCircle, Play, Volume2 } from 'lucide-react';

export default function LessonGroupPage() {
  const params = useParams();
  const groupId = params.group as string;
  const { progress, completeLesson, addXp } = useProgress();
  
  const group = getGroupById(groupId);
  
  if (!group) {
    return (
      <div className="min-h-screen bg-[#FAFAFA] pt-24 pb-12 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-2xl font-bold text-[#333] mb-4">Lesson not found</h1>
          <Link href="/lessons">
            <Button>Back to Lessons</Button>
          </Link>
        </div>
      </div>
    );
  }

  const masteredInGroup = group.characters.filter(c => 
    progress.masteredCharacters.includes(c.id)
  ).length;
  const isComplete = masteredInGroup === group.characters.length;

  const handleComplete = () => {
    if (!progress.completedLessons.includes(group.id)) {
      completeLesson(group.id);
      addXp(50);
    }
  };

  const playAllAudio = () => {
    group.characters.forEach((char, i) => {
      setTimeout(() => {
        console.log('Playing audio for:', char.character);
      }, i * 500);
    });
  };

  return (
    <div className="min-h-screen bg-[#FAFAFA] pt-24 pb-12 px-4">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8"
        >
          <Link 
            href="/lessons" 
            className="inline-flex items-center gap-2 text-gray-500 hover:text-[#333] mb-4"
          >
            <ArrowLeft size={18} /> Back to Lessons
          </Link>
          
          <div className="flex items-center gap-4 mb-4">
            <div className={`w-14 h-14 rounded-xl flex items-center justify-center text-2xl font-bold ${
              isComplete ? 'bg-[#A3D9A5] text-white' : 'bg-[#F8C8DC] text-[#333]'
            }`}>
              {isComplete ? <CheckCircle size={28} /> : group.order}
            </div>
            <div>
              <h1 className="text-3xl font-bold text-[#333]">{group.name}</h1>
              <p className="text-gray-500">{group.description}</p>
            </div>
          </div>

          <div className="flex items-center gap-4">
            <div className="flex-1 h-3 bg-gray-100 rounded-full overflow-hidden">
              <div 
                className={`h-full rounded-full transition-all ${
                  isComplete ? 'bg-[#A3D9A5]' : 'bg-[#F8C8DC]'
                }`}
                style={{ width: `${(masteredInGroup / group.characters.length) * 100}%` }}
              />
            </div>
            <span className="text-sm font-medium text-gray-600">
              {masteredInGroup}/{group.characters.length} mastered
            </span>
          </div>
        </motion.div>

        {/* Play All Audio */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="mb-8"
        >
          <Button variant="secondary" onClick={playAllAudio} className="gap-2">
            <Volume2 size={18} /> Listen to All
          </Button>
        </motion.div>

        {/* Characters Grid */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
        >
          <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-5 gap-4">
            {group.characters.map((character, i) => (
              <motion.div
                key={character.id}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.3 + i * 0.05 }}
              >
                <CharacterCard character={character} size="lg" showDetails />
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Complete Button */}
        {isComplete && !progress.completedLessons.includes(group.id) && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="mt-8 text-center"
          >
            <Card className="bg-[#B8EAD9]/30 border-[#B8EAD9]">
              <h3 className="text-xl font-bold text-[#333] mb-2">🎉 Lesson Complete!</h3>
              <p className="text-gray-600 mb-4">You&apos;ve mastered all characters in this lesson!</p>
              <Button onClick={handleComplete} className="gap-2">
                <CheckCircle size={18} /> Complete & Earn 50 XP
              </Button>
            </Card>
          </motion.div>
        )}

        {/* Quiz Button */}
        {isComplete && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="mt-6 text-center"
          >
            <Link href={`/quiz?group=${group.id}`}>
              <Button variant="accent" className="gap-2">
                Take Quiz for this Lesson
              </Button>
            </Link>
          </motion.div>
        )}
      </div>
    </div>
  );
}
