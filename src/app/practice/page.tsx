'use client';

import { useEffect, useRef, useState, useCallback, Suspense } from 'react';
import { motion } from 'framer-motion';
import { useSearchParams } from 'next/navigation';
import Card from '@/components/ui/Card';
import Button from '@/components/ui/Button';
import { getCharacterById, hiraganaCharacters } from '@/lib/data/hiragana';
import { Trash2, Eye, EyeOff, ChevronLeft, ChevronRight } from 'lucide-react';

interface Point {
  x: number;
  y: number;
}

function PracticeContent() {
  const searchParams = useSearchParams();
  const charParam = searchParams.get('char');
  
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [isDrawing, setIsDrawing] = useState(false);
  const [showGuide, setShowGuide] = useState(true);
  const [strokeColor, setStrokeColor] = useState('#333333');
  const [currentCharIndex, setCurrentCharIndex] = useState(0);
  
  const characters = hiraganaCharacters;
  const currentChar = charParam 
    ? getCharacterById(charParam) 
    : characters[currentCharIndex];

  const getStrokePaths = (char: string): string[] => {
    const strokeMap: Record<string, string[]> = {
      'あ': ['M30,20 Q50,10 70,20 Q80,30 70,50 Q50,70 30,60 Q20,40 30,20', 'M25,35 Q50,25 75,35', 'M50,25 L50,65'],
      'い': ['M30,25 Q50,15 65,30', 'M35,50 Q50,40 60,55'],
      'う': ['M25,25 Q40,15 55,25 Q70,35 55,50', 'M55,30 Q70,40 60,55'],
      'え': ['M30,25 Q50,15 65,30 Q50,50 30,45', 'M50,30 L50,55'],
      'お': ['M30,20 Q50,10 70,20 Q80,30 70,50 Q50,70 30,60 Q20,40 30,20', 'M30,35 Q50,25 65,40', 'M50,25 L50,55'],
    };
    return strokeMap[char] || [];
  };

  const drawGuide = useCallback((ctx: CanvasRenderingContext2D, char: string) => {
    ctx.fillStyle = '#f0f0f0';
    ctx.fillRect(0, 0, 300, 300);
    
    ctx.strokeStyle = '#e0e0e0';
    ctx.lineWidth = 1;
    
    ctx.beginPath();
    ctx.moveTo(150, 10);
    ctx.lineTo(150, 290);
    ctx.stroke();
    
    ctx.beginPath();
    ctx.moveTo(10, 150);
    ctx.lineTo(290, 150);
    ctx.stroke();
    
    ctx.beginPath();
    ctx.arc(150, 150, 120, 0, Math.PI * 2);
    ctx.stroke();

    const paths = getStrokePaths(char);
    paths.forEach((path, i) => {
      setTimeout(() => {
        const canvas = canvasRef.current;
        if (!canvas) return;
        const c = canvas.getContext('2d');
        if (!c) return;
        
        c.strokeStyle = 'rgba(200, 200, 200, 0.5)';
        c.lineWidth = 8;
        c.lineCap = 'round';
        c.lineJoin = 'round';
        
        const tempPath = document.createElementNS('http://www.w3.org/2000/svg', 'path');
        tempPath.setAttribute('d', path);
        
        const pathLength = tempPath.getTotalLength();
        c.beginPath();
        
        let currentLength = 0;
        const points: Point[] = [];
        
        while (currentLength < pathLength) {
          const point = tempPath.getPointAtLength(currentLength);
          points.push({ x: point.x, y: point.y });
          currentLength += 5;
        }
        
        points.forEach((point, idx) => {
          if (idx === 0) {
            c.moveTo(point.x, point.y);
          } else {
            c.lineTo(point.x, point.y);
          }
        });
        
        c.stroke();
      }, i * 300);
    });
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    
    if (showGuide && currentChar) {
      drawGuide(ctx, currentChar.character);
    } else {
      ctx.fillStyle = '#ffffff';
      ctx.fillRect(0, 0, 300, 300);
    }
  }, [showGuide, currentChar, drawGuide]);

  const startDrawing = (e: React.MouseEvent<HTMLCanvasElement> | React.TouchEvent<HTMLCanvasElement>) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    
    if (!showGuide) {
      ctx.fillStyle = '#ffffff';
      ctx.fillRect(0, 0, 300, 300);
    } else {
      drawGuide(ctx, currentChar?.character || '');
    }
    
    ctx.strokeStyle = strokeColor;
    ctx.lineWidth = 8;
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    
    setIsDrawing(true);
    
    const rect = canvas.getBoundingClientRect();
    let x: number, y: number;
    
    if ('touches' in e) {
      x = e.touches[0].clientX - rect.left;
      y = e.touches[0].clientY - rect.top;
    } else {
      x = e.clientX - rect.left;
      y = e.clientY - rect.top;
    }
    
    ctx.beginPath();
    ctx.moveTo(x, y);
  };

  const draw = (e: React.MouseEvent<HTMLCanvasElement> | React.TouchEvent<HTMLCanvasElement>) => {
    if (!isDrawing) return;
    
    const canvas = canvasRef.current;
    if (!canvas) return;
    
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    
    const rect = canvas.getBoundingClientRect();
    let x: number, y: number;
    
    if ('touches' in e) {
      x = e.touches[0].clientX - rect.left;
      y = e.touches[0].clientY - rect.top;
    } else {
      x = e.clientX - rect.left;
      y = e.clientY - rect.top;
    }
    
    ctx.lineTo(x, y);
    ctx.stroke();
  };

  const stopDrawing = () => {
    setIsDrawing(false);
  };

  const clearCanvas = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(0, 0, 300, 300);
    
    if (showGuide && currentChar) {
      drawGuide(ctx, currentChar.character);
    }
  };

  const prevChar = () => {
    setCurrentCharIndex((prev) => Math.max(0, prev - 1));
    clearCanvas();
  };

  const nextChar = () => {
    setCurrentCharIndex((prev) => Math.min(characters.length - 1, prev + 1));
    clearCanvas();
  };

  if (!currentChar) return null;

  return (
    <div className="min-h-screen bg-[#FAFAFA] pt-24 pb-12 px-4">
      <div className="max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-8"
        >
          <h1 className="text-3xl font-bold text-[#333] mb-2">Writing Practice</h1>
          <p className="text-gray-500">Practice writing Hiragana characters</p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-8">
          {/* Canvas Section */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
          >
            <Card className="p-4">
              <div className="flex items-center justify-between mb-4">
                <Button 
                  variant="ghost" 
                  size="sm"
                  onClick={prevChar}
                  disabled={currentCharIndex === 0}
                >
                  <ChevronLeft size={20} />
                </Button>
                
                <div className="text-center">
                  <span className="japanese text-3xl text-[#333]">{currentChar.character}</span>
                  <p className="text-sm text-gray-500">{currentChar.romaji}</p>
                </div>
                
                <Button 
                  variant="ghost" 
                  size="sm"
                  onClick={nextChar}
                  disabled={currentCharIndex === characters.length - 1}
                >
                  <ChevronRight size={20} />
                </Button>
              </div>

              <div className="flex justify-center mb-4">
                <canvas
                  ref={canvasRef}
                  width={300}
                  height={300}
                  className="border-2 border-gray-200 rounded-xl cursor-crosshair touch-none"
                  onMouseDown={startDrawing}
                  onMouseMove={draw}
                  onMouseUp={stopDrawing}
                  onMouseLeave={stopDrawing}
                  onTouchStart={startDrawing}
                  onTouchMove={draw}
                  onTouchEnd={stopDrawing}
                />
              </div>

              <div className="flex items-center justify-center gap-4">
                <Button variant="secondary" size="sm" onClick={clearCanvas} className="gap-2">
                  <Trash2 size={16} /> Clear
                </Button>
                
                <Button 
                  variant={showGuide ? 'primary' : 'secondary'} 
                  size="sm" 
                  onClick={() => setShowGuide(!showGuide)}
                  className="gap-2"
                >
                  {showGuide ? <Eye size={16} /> : <EyeOff size={16} />}
                  {showGuide ? 'Hide Guide' : 'Show Guide'}
                </Button>
              </div>
            </Card>
          </motion.div>

          {/* Character Info */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            className="space-y-4"
          >
            <Card>
              <h3 className="font-bold text-[#333] mb-4">Stroke Order</h3>
              <div className="text-center py-4">
                <span className="japanese text-6xl text-[#333]">{currentChar.character}</span>
                <p className="mt-4 text-gray-500 text-sm">
                  Follow the stroke order for proper writing
                </p>
              </div>
            </Card>

            <Card>
              <h3 className="font-bold text-[#333] mb-4">Example Word</h3>
              <div className="text-center py-2">
                <p className="japanese text-2xl text-[#333]">{currentChar.exampleWord}</p>
                <p className="text-gray-500">{currentChar.exampleMeaning}</p>
              </div>
            </Card>

            <Card>
              <h3 className="font-bold text-[#333] mb-4">Tips</h3>
              <ul className="text-sm text-gray-600 space-y-2">
                <li>• Start from the top and move down</li>
                <li>• Pay attention to stroke direction</li>
                <li>• Practice each character 10 times</li>
                <li>• Use the guide lines for proper proportions</li>
              </ul>
            </Card>
          </motion.div>
        </div>
      </div>
    </div>
  );
}

export default function PracticePage() {
  return (
    <Suspense fallback={
      <div className="min-h-screen bg-[#FAFAFA] pt-24 pb-12 px-4 flex items-center justify-center">
        <div className="text-[#333]">Loading practice...</div>
      </div>
    }>
      <PracticeContent />
    </Suspense>
  );
}
