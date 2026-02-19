'use client';

import { useState, useEffect, Suspense } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useSearchParams, useRouter } from 'next/navigation';
import Card from '@/components/ui/Card';
import Button from '@/components/ui/Button';
import Input from '@/components/ui/Input';
import { useProgress } from '@/lib/hooks/useProgress';
import { hiraganaCharacters, getGroupById } from '@/lib/data/hiragana';
import { CheckCircle, XCircle, Trophy, ArrowRight, RotateCcw, Volume2 } from 'lucide-react';

type QuizType = 'multiple-choice' | 'type-romaji' | 'audio';

interface Question {
  character: typeof hiraganaCharacters[0];
  type: QuizType;
  options: string[];
  correctAnswer: string;
}

function QuizContent() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const { addXp, addQuizResult } = useProgress();
  
  const groupParam = searchParams.get('group');
  const charParam = searchParams.get('char');
  
  const [quizStarted, setQuizStarted] = useState(false);
  const [questions, setQuestions] = useState<Question[]>([]);
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState<string | null>(null);
  const [typedAnswer, setTypedAnswer] = useState('');
  const [showResult, setShowResult] = useState(false);
  const [isCorrect, setIsCorrect] = useState(false);
  const [score, setScore] = useState(0);
  const [quizComplete, setQuizComplete] = useState(false);
  const [timeLeft, setTimeLeft] = useState(30);

  const generateQuestions = (): Question[] => {
    let chars = [...hiraganaCharacters];
    
    if (groupParam) {
      const group = getGroupById(groupParam);
      if (group) chars = group.characters;
    }
    
    if (charParam) {
      chars = chars.filter(c => c.id === charParam);
    }
    
    const shuffled = chars.sort(() => Math.random() - 0.5);
    const selected = shuffled.slice(0, 10);
    
    return selected.map(char => {
      const types: QuizType[] = ['multiple-choice', 'type-romaji'];
      const type = types[Math.floor(Math.random() * types.length)];
      
      const otherChars = hiraganaCharacters.filter(c => c.id !== char.id);
      const wrongOptions = otherChars
        .sort(() => Math.random() - 0.5)
        .slice(0, 3)
        .map(c => c.romaji);
      
      const options = [char.romaji, ...wrongOptions].sort(() => Math.random() - 0.5);
      
      return {
        character: char,
        type,
        options,
        correctAnswer: char.romaji,
      };
    });
  };

  const startQuiz = () => {
    setQuestions(generateQuestions());
    setQuizStarted(true);
    setCurrentQuestion(0);
    setScore(0);
    setQuizComplete(false);
  };

  useEffect(() => {
    if (quizStarted && !quizComplete) {
      const timer = setInterval(() => {
        setTimeLeft(prev => {
          if (prev <= 1) {
            handleAnswer('');
            return 30;
          }
          return prev - 1;
        });
      }, 1000);
      
      return () => clearInterval(timer);
    }
  }, [quizStarted, quizComplete, currentQuestion]);

  const handleAnswer = (answer: string) => {
    const question = questions[currentQuestion];
    const correct = answer.toLowerCase().trim() === question.correctAnswer.toLowerCase().trim();
    
    setSelectedAnswer(answer);
    setIsCorrect(correct);
    setShowResult(true);
    
    if (correct) {
      setScore(prev => prev + 1);
      addXp(10);
    }
    
    setTimeout(() => {
      setShowResult(false);
      setSelectedAnswer(null);
      setTypedAnswer('');
      
      if (currentQuestion < questions.length - 1) {
        setCurrentQuestion(prev => prev + 1);
        setTimeLeft(30);
      } else {
        setQuizComplete(true);
        const accuracy = Math.round((score + (correct ? 1 : 0)) / questions.length * 100);
        addQuizResult({
          date: new Date().toISOString(),
          type: 'multiple-choice',
          score: accuracy,
          totalQuestions: questions.length,
          xpEarned: (score + (correct ? 1 : 0)) * 10,
          timeSpent: (questions.length - currentQuestion) * 30,
        });
      }
    }, 1500);
  };

  const playAudio = (e: React.MouseEvent) => {
    e.stopPropagation();
    console.log('Playing audio');
  };

  if (!quizStarted) {
    return (
      <div className="min-h-screen bg-[#FAFAFA] pt-24 pb-12 px-4">
        <div className="max-w-2xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <div className="w-24 h-24 mx-auto mb-6 rounded-full bg-[#F8C8DC] flex items-center justify-center">
              <Trophy size={48} className="text-[#333]" />
            </div>
            
            <h1 className="text-3xl font-bold text-[#333] mb-4">Hiragana Quiz</h1>
            <p className="text-gray-500 mb-8">
              Test your knowledge with 10 questions. Earn XP for each correct answer!
            </p>
            
            <Card className="text-left mb-8">
              <h3 className="font-bold text-[#333] mb-4">Quiz Rules</h3>
              <ul className="text-gray-600 space-y-2">
                <li>• 10 questions per quiz</li>
                <li>• Multiple choice & type romaji questions</li>
                <li>• 30 seconds per question</li>
                <li>• +10 XP for each correct answer</li>
              </ul>
            </Card>
            
            <Button size="lg" onClick={startQuiz} className="gap-2">
              Start Quiz <ArrowRight size={20} />
            </Button>
          </motion.div>
        </div>
      </div>
    );
  }

  if (quizComplete) {
    const accuracy = Math.round((score / questions.length) * 100);
    const xpEarned = score * 10;
    
    return (
      <div className="min-h-screen bg-[#FAFAFA] pt-24 pb-12 px-4">
        <div className="max-w-2xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
          >
            <div className="w-24 h-24 mx-auto mb-6 rounded-full bg-[#B8EAD9] flex items-center justify-center">
              <Trophy size={48} className="text-[#333]" />
            </div>
            
            <h1 className="text-3xl font-bold text-[#333] mb-4">Quiz Complete!</h1>
            
            <Card className="mb-8">
              <div className="grid grid-cols-3 gap-4 text-center">
                <div>
                  <p className="text-4xl font-bold text-[#333]">{score}/{questions.length}</p>
                  <p className="text-sm text-gray-500">Correct</p>
                </div>
                <div>
                  <p className="text-4xl font-bold text-[#333]">{accuracy}%</p>
                  <p className="text-sm text-gray-500">Accuracy</p>
                </div>
                <div>
                  <p className="text-4xl font-bold text-[#F8C8DC]">+{xpEarned}</p>
                  <p className="text-sm text-gray-500">XP Earned</p>
                </div>
              </div>
            </Card>
            
            <div className="flex items-center justify-center gap-4">
              <Button variant="secondary" onClick={startQuiz} className="gap-2">
                <RotateCcw size={18} /> Try Again
              </Button>
              <Button onClick={() => router.push('/dashboard')} className="gap-2">
                Back to Dashboard <ArrowRight size={18} />
              </Button>
            </div>
          </motion.div>
        </div>
      </div>
    );
  }

  const question = questions[currentQuestion];

  return (
    <div className="min-h-screen bg-[#FAFAFA] pt-24 pb-12 px-4">
      <div className="max-w-2xl mx-auto">
        {/* Progress */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8"
        >
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm text-gray-500">
              Question {currentQuestion + 1} of {questions.length}
            </span>
            <span className="text-sm font-medium text-[#333]">
              {timeLeft}s
            </span>
          </div>
          <div className="h-2 bg-gray-100 rounded-full overflow-hidden">
            <motion.div 
              className="h-full bg-[#F8C8DC]"
              initial={{ width: 0 }}
              animate={{ width: `${((currentQuestion + 1) / questions.length) * 100}%` }}
            />
          </div>
        </motion.div>

        {/* Question */}
        <AnimatePresence mode="wait">
          <motion.div
            key={currentQuestion}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
          >
            <Card className="text-center mb-6">
              <p className="text-sm text-gray-500 mb-4">
                {question.type === 'multiple-choice' 
                  ? 'What character is this?' 
                  : 'Type the romaji for this character'}
              </p>
              
              <div className="flex items-center justify-center gap-4 mb-6">
                <span className="japanese text-8xl text-[#333]">
                  {question.character.character}
                </span>
                <Button variant="ghost" onClick={playAudio}>
                  <Volume2 size={24} />
                </Button>
              </div>
              
              <p className="text-sm text-gray-400 mb-2">
                Example: {question.character.exampleWord} ({question.character.exampleMeaning})
              </p>
            </Card>

            {/* Answer Options */}
            {question.type === 'multiple-choice' ? (
              <div className="grid grid-cols-2 gap-4">
                {question.options.map((option, i) => (
                  <motion.button
                    key={option}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: i * 0.1 }}
                    onClick={() => !showResult && handleAnswer(option)}
                    disabled={showResult}
                    className={`
                      p-4 rounded-xl font-semibold text-lg transition-all
                      ${showResult 
                        ? option === question.correctAnswer 
                          ? 'bg-[#A3D9A5] text-white' 
                          : selectedAnswer === option 
                            ? 'bg-[#F5A3A3] text-white'
                            : 'bg-gray-100 text-gray-400'
                        : 'bg-white border-2 border-gray-200 text-[#333] hover:border-[#F8C8DC] hover:bg-[#F8C8DC]/10'
                      }
                    `}
                  >
                    {option}
                  </motion.button>
                ))}
              </div>
            ) : (
              <div className="flex gap-4">
                <Input
                  value={typedAnswer}
                  onChange={(e) => setTypedAnswer(e.target.value)}
                  placeholder="Type romaji (e.g., a, i, u)"
                  className="flex-1"
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' && !showResult) {
                      handleAnswer(typedAnswer);
                    }
                  }}
                />
                <Button 
                  onClick={() => handleAnswer(typedAnswer)}
                  disabled={showResult || !typedAnswer}
                >
                  Submit
                </Button>
              </div>
            )}

            {/* Result Feedback */}
            <AnimatePresence>
              {showResult && (
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                  className={`
                    mt-6 p-4 rounded-xl flex items-center gap-3
                    ${isCorrect ? 'bg-[#A3D9A5]/30' : 'bg-[#F5A3A3]/30'}
                  `}
                >
                  {isCorrect ? (
                    <>
                      <CheckCircle size={24} className="text-[#A3D9A5]" />
                      <span className="font-semibold text-[#333]">Correct! +10 XP</span>
                    </>
                  ) : (
                    <>
                      <XCircle size={24} className="text-[#F5A3A3]" />
                      <span className="font-semibold text-[#333]">
                        Wrong! The answer is {question.correctAnswer}
                      </span>
                    </>
                  )}
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}

export default function QuizPage() {
  return (
    <Suspense fallback={
      <div className="min-h-screen bg-[#FAFAFA] pt-24 pb-12 px-4 flex items-center justify-center">
        <div className="text-[#333]">Loading quiz...</div>
      </div>
    }>
      <QuizContent />
    </Suspense>
  );
}
