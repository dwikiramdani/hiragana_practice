'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import Card from '@/components/ui/Card';
import Button from '@/components/ui/Button';
import { useProgress } from '@/lib/hooks/useProgress';
import { getAllGroups } from '@/lib/data/hiragana';
import { LEVEL_THRESHOLDS } from '@/types';
import { Flame, Star, Target, BookOpen, PenTool, Brain, ArrowRight, Trophy } from 'lucide-react';

export default function DashboardPage() {
  const { progress } = useProgress();
  const groups = getAllGroups();
  
  const masteredCount = progress.masteredCharacters.length;
  const totalCharacters = 71;
  const accuracy = progress.totalQuestionsAnswered > 0 
    ? Math.round((progress.correctAnswers / progress.totalQuestionsAnswered) * 100) 
    : 0;
  
  const currentLevelXp = LEVEL_THRESHOLDS.find(t => t.level === progress.level)?.xp || 0;
  const nextLevelXp = LEVEL_THRESHOLDS.find(t => t.level === progress.level + 1)?.xp || LEVEL_THRESHOLDS[9].xp;
  const levelProgress = ((progress.xp - currentLevelXp) / (nextLevelXp - currentLevelXp)) * 100;

  const nextLesson = groups.find(g => !progress.completedLessons.includes(g.id)) || groups[0];

  return (
    <div className="min-h-screen bg-[#FAFAFA] pt-24 pb-12 px-4">
      <div className="max-w-6xl mx-auto">
        {/* Welcome Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8"
        >
          <h1 className="text-3xl font-bold text-[#333] mb-2">
            Welcome back! 👋
          </h1>
          <p className="text-[#666]">Continue your Hiragana learning journey</p>
        </motion.div>

        {/* Stats Cards */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}>
            <Card className="bg-gradient-to-br from-[#F8C8DC]/30 to-[#F8C8DC]/10">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-xl bg-[#F8C8DC] flex items-center justify-center">
                  <Target size={24} className="text-[#333]" />
                </div>
                <div>
                  <p className="text-sm text-[#666]">Progress</p>
                  <p className="text-2xl font-bold text-[#333]">{masteredCount}/{totalCharacters}</p>
                </div>
              </div>
            </Card>
          </motion.div>

          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}>
            <Card className="bg-gradient-to-br from-[#FF9F43]/30 to-[#FF9F43]/10">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-xl bg-[#FF9F43]/30 flex items-center justify-center">
                  <Flame size={24} className="text-white" />
                </div>
                <div>
                  <p className="text-sm text-[#666]">Streak</p>
                  <p className="text-2xl font-bold text-[#333]">{progress.streak} days</p>
                </div>
              </div>
            </Card>
          </motion.div>

          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }}>
            <Card className="bg-gradient-to-br from-[#F8C8DC]/30 to-[#F8C8DC]/10">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-xl bg-[#F8C8DC] flex items-center justify-center">
                  <Star size={24} className="text-[#333]" />
                </div>
                <div>
                  <p className="text-sm text-[#666]">XP Points</p>
                  <p className="text-2xl font-bold text-[#333]">{progress.xp}</p>
                </div>
              </div>
            </Card>
          </motion.div>

          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4 }}>
            <Card className="bg-gradient-to-br from-[#B8EAD9]/30 to-[#B8EAD9]/10">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-xl bg-[#B8EAD9] flex items-center justify-center">
                  <Trophy size={24} className="text-[#333]" />
                </div>
                <div>
                  <p className="text-sm text-[#666]">Accuracy</p>
                  <p className="text-2xl font-bold text-[#333]">{accuracy}%</p>
                </div>
              </div>
            </Card>
          </motion.div>
        </div>

        {/* Level Progress */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.5 }}>
          <Card className="mb-8">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-full bg-[#F8C8DC] flex items-center justify-center text-xl font-bold text-[#333]">
                  {progress.level}
                </div>
                <div>
                  <p className="font-semibold text-[#333]">Level {progress.level}</p>
                  <p className="text-sm text-gray-500">{progress.xp} / {nextLevelXp} XP</p>
                </div>
              </div>
              <span className="text-sm text-gray-500">
                {nextLevelXp - progress.xp} XP to next level
              </span>
            </div>
            <div className="h-3 bg-gray-100 rounded-full overflow-hidden">
              <motion.div 
                className="h-full bg-gradient-to-r from-[#F8C8DC] to-[#E8A8C0]"
                initial={{ width: 0 }}
                animate={{ width: `${Math.min(levelProgress, 100)}%` }}
                transition={{ delay: 0.6, duration: 0.8 }}
              />
            </div>
          </Card>
        </motion.div>

        {/* Quick Actions */}
        <div className="grid md:grid-cols-3 gap-6 mb-8">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.6 }}>
            <Link href="/lessons">
              <Card hover className="h-full">
                <div className="w-14 h-14 rounded-2xl bg-[#F8C8DC]/30 flex items-center justify-center mb-4">
                  <BookOpen size={28} className="text-[#333]" />
                </div>
                <h3 className="text-xl font-bold text-[#333] mb-2">Continue Learning</h3>
                <p className="text-gray-500 mb-4">Pick up where you left off</p>
                <div className="flex items-center text-[#E8A8C0] font-medium">
                  {nextLesson.name} <ArrowRight size={18} />
                </div>
              </Card>
            </Link>
          </motion.div>

          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.7 }}>
            <Link href="/practice">
              <Card hover className="h-full">
                <div className="w-14 h-14 rounded-2xl bg-[#CFE9F7]/30 flex items-center justify-center mb-4">
                  <PenTool size={28} className="text-[#333]" />
                </div>
                <h3 className="text-xl font-bold text-[#333] mb-2">Writing Practice</h3>
                <p className="text-gray-500 mb-4">Practice writing Hiragana</p>
                <div className="flex items-center text-[#5C7AEA] font-medium">
                  Start practicing <ArrowRight size={18} />
                </div>
              </Card>
            </Link>
          </motion.div>

          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.8 }}>
            <Link href="/quiz">
              <Card hover className="h-full">
                <div className="w-14 h-14 rounded-2xl bg-[#B8EAD9]/30 flex items-center justify-center mb-4">
                  <Brain size={28} className="text-[#333]" />
                </div>
                <h3 className="text-xl font-bold text-[#333] mb-2">Take a Quiz</h3>
                <p className="text-gray-500 mb-4">Test your knowledge</p>
                <div className="flex items-center text-[#5C9E7A] font-medium">
                  Start quiz <ArrowRight size={18} />
                </div>
              </Card>
            </Link>
          </motion.div>
        </div>

        {/* Lesson Progress */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.9 }}>
          <h2 className="text-2xl font-bold text-[#333] mb-4">Lesson Progress</h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
            {groups.slice(0, 8).map((group, i) => {
              const masteredInGroup = group.characters.filter(c => 
                progress.masteredCharacters.includes(c.id)
              ).length;
              const progressPercent = (masteredInGroup / group.characters.length) * 100;
              const isComplete = progressPercent === 100;

              return (
                <Link key={group.id} href={`/lessons/${group.id}`}>
                  <Card hover className="relative overflow-hidden">
                    {isComplete && (
                      <div className="absolute top-3 right-3">
                        <Trophy size={20} className="text-[#F7C59F]" />
                      </div>
                    )}
                    <div className="flex items-center gap-3 mb-3">
                      <div className={`w-10 h-10 rounded-lg flex items-center justify-center font-bold ${
                        isComplete ? 'bg-[#A3D9A5] text-white' : 'bg-[#F8C8DC] text-[#333]'
                      }`}>
                        {i + 1}
                      </div>
                      <div>
                        <h3 className="font-semibold text-[#333] text-sm">{group.name}</h3>
                        <p className="text-xs text-gray-400">{masteredInGroup}/{group.characters.length}</p>
                      </div>
                    </div>
                    <div className="h-2 bg-gray-100 rounded-full overflow-hidden">
                      <div 
                        className={`h-full rounded-full transition-all ${
                          isComplete ? 'bg-[#A3D9A5]' : 'bg-[#F8C8DC]'
                        }`}
                        style={{ width: `${progressPercent}%` }}
                      />
                    </div>
                  </Card>
                </Link>
              );
            })}
          </div>
        </motion.div>
      </div>
    </div>
  );
}
