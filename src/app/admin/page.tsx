'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import Card from '@/components/ui/Card';
import Button from '@/components/ui/Button';
import Input from '@/components/ui/Input';
import { useProgress } from '@/lib/hooks/useProgress';
import { hiraganaCharacters, getAllGroups } from '@/lib/data/hiragana';
import { Users, BookOpen, BarChart3, AlertTriangle, Trash2, Edit, Plus } from 'lucide-react';

export default function AdminPage() {
  const { progress, resetProgress } = useProgress();
  const groups = getAllGroups();
  
  const [activeTab, setActiveTab] = useState<'overview' | 'characters' | 'users'>('overview');

  const totalCharacters = hiraganaCharacters.length;
  const masteredCount = progress.masteredCharacters.length;
  const accuracy = progress.totalQuestionsAnswered > 0 
    ? Math.round((progress.correctAnswers / progress.totalQuestionsAnswered) * 100) 
    : 0;

  const charactersByGroup = groups.map(group => ({
    name: group.name,
    total: group.characters.length,
    mastered: group.characters.filter(c => progress.masteredCharacters.includes(c.id)).length,
  }));

  const failedCharacters = hiraganaCharacters.filter(c => !progress.masteredCharacters.includes(c.id));

  return (
    <div className="min-h-screen bg-[#FAFAFA] pt-24 pb-12 px-4">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8"
        >
          <h1 className="text-3xl font-bold text-[#333] mb-2">Admin Panel</h1>
          <p className="text-[#666]">Manage characters, view stats, and monitor progress</p>
        </motion.div>

        {/* Tabs */}
        <div className="flex gap-2 mb-8">
          {[
            { id: 'overview', label: 'Overview', icon: BarChart3 },
            { id: 'characters', label: 'Characters', icon: BookOpen },
            { id: 'users', label: 'Users', icon: Users },
          ].map(tab => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as typeof activeTab)}
              className={`
                flex items-center gap-2 px-4 py-2 rounded-xl font-medium transition-colors
                ${activeTab === tab.id 
                  ? 'bg-[#F8C8DC] text-[#333]' 
                  : 'bg-white text-gray-600 hover:bg-gray-100'
                }
              `}
            >
              <tab.icon size={18} />
              {tab.label}
            </button>
          ))}
        </div>

        {/* Overview Tab */}
        {activeTab === 'overview' && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
              <Card>
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-xl bg-[#F8C8DC] flex items-center justify-center">
                    <Users size={24} className="text-[#333]" />
                  </div>
                  <div>
                    <p className="text-sm text-gray-500">Total Users</p>
                    <p className="text-2xl font-bold text-[#333]">1</p>
                  </div>
                </div>
              </Card>
              
              <Card>
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-xl bg-[#CFE9F7] flex items-center justify-center">
                    <BookOpen size={24} className="text-[#333]" />
                  </div>
                  <div>
                    <p className="text-sm text-gray-500">Characters</p>
                    <p className="text-2xl font-bold text-[#333]">{totalCharacters}</p>
                  </div>
                </div>
              </Card>
              
              <Card>
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-xl bg-[#B8EAD9] flex items-center justify-center">
                    <BarChart3 size={24} className="text-[#333]" />
                  </div>
                  <div>
                    <p className="text-sm text-gray-500">Mastery Rate</p>
                    <p className="text-2xl font-bold text-[#333]">{Math.round((masteredCount / totalCharacters) * 100)}%</p>
                  </div>
                </div>
              </Card>
              
              <Card>
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-xl bg-[#F7C59F] flex items-center justify-center">
                    <AlertTriangle size={24} className="text-[#333]" />
                  </div>
                  <div>
                    <p className="text-sm text-gray-500">Not Mastered</p>
                    <p className="text-2xl font-bold text-[#333]">{failedCharacters.length}</p>
                  </div>
                </div>
              </Card>
            </div>

            {/* Progress by Group */}
            <Card>
              <h3 className="font-bold text-[#333] mb-4">Progress by Group</h3>
              <div className="space-y-4">
                {charactersByGroup.map((group, i) => (
                  <div key={i}>
                    <div className="flex items-center justify-between mb-1">
                      <span className="text-sm font-medium text-[#333]">{group.name}</span>
                      <span className="text-sm text-gray-500">{group.mastered}/{group.total}</span>
                    </div>
                    <div className="h-2 bg-gray-100 rounded-full overflow-hidden">
                      <div 
                        className="h-full bg-[#F8C8DC] rounded-full"
                        style={{ width: `${(group.mastered / group.total) * 100}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </Card>
          </motion.div>
        )}

        {/* Characters Tab */}
        {activeTab === 'characters' && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
            <Card className="mb-6">
              <div className="flex items-center justify-between mb-4">
                <h3 className="font-bold text-[#333]">All Characters ({totalCharacters})</h3>
                <Button size="sm" className="gap-2">
                  <Plus size={16} /> Add Character
                </Button>
              </div>
              
              <div className="grid grid-cols-2 sm:grid-cols-4 md:grid-cols-6 lg:grid-cols-8 gap-3">
                {hiraganaCharacters.map(char => {
                  const isMastered = progress.masteredCharacters.includes(char.id);
                  return (
                    <div
                      key={char.id}
                      className={`
                        p-3 rounded-xl text-center
                        ${isMastered ? 'bg-[#A3D9A5]/30' : 'bg-gray-100'}
                      `}
                    >
                      <span className="japanese text-xl text-[#333]">{char.character}</span>
                      <p className="text-xs text-gray-500">{char.romaji}</p>
                    </div>
                  );
                })}
              </div>
            </Card>

            {/* Failed Characters */}
            <Card>
              <h3 className="font-bold text-[#333] mb-4">Characters Not Yet Mastered ({failedCharacters.length})</h3>
              <div className="grid grid-cols-2 sm:grid-cols-4 md:grid-cols-6 lg:grid-cols-8 gap-3">
                {failedCharacters.map(char => (
                  <div
                    key={char.id}
                    className="p-3 rounded-xl bg-[#F5A3A3]/20 text-center"
                  >
                    <span className="japanese text-xl text-[#333]">{char.character}</span>
                    <p className="text-xs text-gray-500">{char.romaji}</p>
                  </div>
                ))}
              </div>
            </Card>
          </motion.div>
        )}

        {/* Users Tab */}
        {activeTab === 'users' && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
            <Card>
              <div className="flex items-center justify-between mb-6">
                <h3 className="font-bold text-[#333]">User Statistics</h3>
                <Button variant="outline" size="sm" onClick={resetProgress} className="gap-2 text-[#F5A3A3]">
                  <Trash2 size={16} /> Reset Progress
                </Button>
              </div>
              
              <div className="grid sm:grid-cols-2 gap-6">
                <div>
                  <h4 className="font-medium text-[#333] mb-4">Current User (Guest)</h4>
                  <div className="space-y-3">
                    <div className="flex justify-between">
                      <span className="text-gray-500">XP</span>
                      <span className="font-medium">{progress.xp}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-500">Level</span>
                      <span className="font-medium">{progress.level}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-500">Streak</span>
                      <span className="font-medium">{progress.streak} days</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-500">Characters Mastered</span>
                      <span className="font-medium">{masteredCount}/{totalCharacters}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-500">Accuracy</span>
                      <span className="font-medium">{accuracy}%</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-500">Lessons Completed</span>
                      <span className="font-medium">{progress.completedLessons.length}</span>
                    </div>
                  </div>
                </div>
                
                <div>
                  <h4 className="font-medium text-[#333] mb-4">Quiz History</h4>
                  {progress.quizResults.length > 0 ? (
                    <div className="space-y-2">
                      {progress.quizResults.slice(-5).map((result, i) => (
                        <div key={i} className="flex justify-between text-sm">
                          <span className="text-gray-500">{result.type}</span>
                          <span className="font-medium">{result.score}%</span>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <p className="text-gray-500 text-sm">No quizzes taken yet</p>
                  )}
                </div>
              </div>
            </Card>
          </motion.div>
        )}
      </div>
    </div>
  );
}
