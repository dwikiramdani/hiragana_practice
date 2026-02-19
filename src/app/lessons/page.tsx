'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import Card from '@/components/ui/Card';
import Button from '@/components/ui/Button';
import { useProgress } from '@/lib/hooks/useProgress';
import { getAllGroups } from '@/lib/data/hiragana';
import { Trophy, CheckCircle, ArrowRight } from 'lucide-react';

export default function LessonsPage() {
  const { progress } = useProgress();
  const groups = getAllGroups();

  return (
    <div className="min-h-screen bg-[#FAFAFA] pt-24 pb-12 px-4">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8"
        >
          <h1 className="text-3xl font-bold text-[#333] mb-2">Lessons</h1>
          <p className="text-[#666]">Master all 71 Hiragana characters</p>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {groups.map((group, i) => {
            const masteredInGroup = group.characters.filter(c => 
              progress.masteredCharacters.includes(c.id)
            ).length;
            const progressPercent = group.characters.length > 0 
              ? Math.round((masteredInGroup / group.characters.length) * 100) 
              : 0;
            const isComplete = progressPercent === 100;

            return (
              <motion.div
                key={group.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.05 }}
              >
                <Link href={`/lessons/${group.id}`}>
                  <Card hover className="h-full">
                    <div className="flex items-start justify-between mb-4">
                      <div className="flex items-center gap-4">
                        <div className={`w-12 h-12 rounded-xl flex items-center justify-center font-bold text-lg ${
                          isComplete ? 'bg-[#A3D9A5] text-white' : 'bg-[#F8C8DC] text-[#333]'
                        }`}>
                          {isComplete ? <CheckCircle size={24} /> : i + 1}
                        </div>
                        <div>
                          <h3 className="font-bold text-[#333]">{group.name}</h3>
                          <p className="text-sm text-gray-500">{group.characters.length} characters</p>
                        </div>
                      </div>
                      {isComplete && <Trophy size={24} className="text-[#F7C59F]" />}
                    </div>

                    <p className="text-sm text-gray-500 mb-4">{group.description}</p>

                    <div className="flex items-center justify-between">
                      <div className="flex-1 mr-4">
                        <div className="h-2 bg-gray-100 rounded-full overflow-hidden">
                          <div 
                            className={`h-full rounded-full transition-all ${
                              isComplete ? 'bg-[#A3D9A5]' : 'bg-[#F8C8DC]'
                            }`}
                            style={{ width: `${progressPercent}%` }}
                          />
                        </div>
                      </div>
                      <span className="text-sm font-medium text-gray-600">{progressPercent}%</span>
                    </div>

                    <div className="mt-4 flex items-center text-[#E8A8C0] font-medium text-sm">
                      {isComplete ? 'Review' : 'Start Lesson'} <ArrowRight size={16} />
                    </div>
                  </Card>
                </Link>
              </motion.div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
