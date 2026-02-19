'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import Button from '@/components/ui/Button';
import Card from '@/components/ui/Card';
import { BookOpen, PenTool, Brain, BarChart3, ArrowRight, Star, Users, Award } from 'lucide-react';
import { lessonGroups } from '@/lib/data/hiragana';

export default function Home() {
  return (
    <div className="min-h-screen bg-[#FAFAFA]">
      {/* Hero Section */}
      <section className="relative pt-32 pb-20 px-4 overflow-hidden">
        {/* Background decorations */}
        <div className="absolute top-20 left-10 w-32 h-32 bg-[#F8C8DC]/30 rounded-full blur-3xl" />
        <div className="absolute bottom-10 right-10 w-48 h-48 bg-[#CFE9F7]/40 rounded-full blur-3xl" />
        <div className="absolute top-40 right-1/4 w-24 h-24 bg-[#B8EAD9]/30 rounded-full blur-2xl" />

        <div className="max-w-6xl mx-auto relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center"
          >
            <div className="inline-flex items-center gap-2 bg-[#B8EAD9]/30 px-4 py-2 rounded-full mb-6">
              <Star size={16} className="text-[#333]" />
              <span className="text-sm font-medium text-[#333]">Learn Hiragana in 7-14 days</span>
            </div>
            
            <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold text-[#333] mb-6 leading-tight">
              Master{' '}
              <span className="text-[#E8A8C0] japanese">ひらがな</span>
              <br />
              the Fun Way
            </h1>
            
            <p className="text-xl text-[#666] max-w-2xl mx-auto mb-10">
              Interactive lessons, writing practice, and quizzes designed for beginners. 
              Track your progress and become fluent in just 2 weeks.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link href="/dashboard">
                <Button size="lg" className="gap-2">
                  Start Learning Free
                  <ArrowRight size={20} />
                </Button>
              </Link>
              <Link href="#roadmap">
                <Button variant="secondary" size="lg">
                  View Roadmap
                </Button>
              </Link>
            </div>

            {/* Hero Characters Preview */}
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.3, duration: 0.5 }}
              className="mt-16 flex items-center justify-center gap-4 md:gap-8"
            >
              {['あ', 'い', 'う', 'え', 'お'].map((char, i) => (
                <motion.span
                  key={char}
                  initial={{ y: 20, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ delay: 0.4 + i * 0.1 }}
                  className="japanese text-5xl md:text-7xl text-[#333] cursor-default"
                  style={{ animationDelay: `${i * 0.1}s` }}
                >
                  {char}
                </motion.span>
              ))}
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 px-4 bg-white">
        <div className="max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl md:text-4xl font-bold text-[#333] mb-4">
              Everything You Need to Learn
            </h2>
            <p className="text-[#666] text-lg">
              Our comprehensive platform makes learning Hiragana easy and enjoyable
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              {
                icon: BookOpen,
                title: 'Guided Lessons',
                description: 'Step-by-step lessons organized by character groups',
                color: 'bg-[#F8C8DC]/30',
              },
              {
                icon: PenTool,
                title: 'Writing Practice',
                description: 'Practice writing with our interactive canvas',
                color: 'bg-[#CFE9F7]/30',
              },
              {
                icon: Brain,
                title: 'Fun Quizzes',
                description: 'Test your knowledge with various quiz types',
                color: 'bg-[#B8EAD9]/30',
              },
              {
                icon: BarChart3,
                title: 'Progress Tracking',
                description: 'Track your learning journey with detailed stats',
                color: 'bg-[#F7C59F]/30',
              },
            ].map((feature, i) => (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
              >
                <Card hover className="h-full text-center">
                  <div className={`${feature.color} w-16 h-16 rounded-2xl flex items-center justify-center mx-auto mb-4`}>
                    <feature.icon size={28} className="text-[#333]" />
                  </div>
                  <h3 className="text-xl font-bold text-[#333] mb-2">{feature.title}</h3>
                  <p className="text-[#666] text-sm">{feature.description}</p>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Roadmap Section */}
      <section id="roadmap" className="py-20 px-4">
        <div className="max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl md:text-4xl font-bold text-[#333] mb-4">
              Learning Roadmap
            </h2>
            <p className="text-[#666] text-lg">
              Master all characters in organized lessons
            </p>
          </motion.div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {lessonGroups.slice(0, 8).map((group, i) => (
              <motion.div
                key={group.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.05 }}
              >
                <Card hover className="flex items-center gap-4">
                  <div className="w-10 h-10 rounded-xl bg-[#F8C8DC] flex items-center justify-center text-[#333] font-bold">
                    {i + 1}
                  </div>
                  <div>
                    <h3 className="font-semibold text-[#333]">{group.name}</h3>
                    <p className="text-xs text-gray-400">{group.characters.length} characters</p>
                  </div>
                </Card>
              </motion.div>
            ))}
          </div>

          <div className="text-center mt-8">
            <Link href="/lessons">
              <Button variant="outline" className="gap-2">
                View All Lessons
                <ArrowRight size={18} />
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 px-4 bg-[#F8C8DC]/20">
        <div className="max-w-4xl mx-auto">
          <div className="grid grid-cols-3 gap-8 text-center">
            {[
              { value: '71', label: 'Characters', icon: BookOpen },
              { value: '13', label: 'Lessons', icon: Award },
              { value: '100%', label: 'Free', icon: Users },
            ].map((stat, i) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
              >
                <div className="text-4xl md:text-5xl font-bold text-[#333] mb-2">
                  {stat.value}
                </div>
                <div className="text-[#666]">{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4">
        <div className="max-w-3xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl md:text-4xl font-bold text-[#333] mb-4">
              Ready to Start Your Journey?
            </h2>
            <p className="text-[#666] text-lg mb-8">
              Join thousands of learners mastering Hiragana every day
            </p>
            <Link href="/dashboard">
              <Button size="lg" className="gap-2">
                Get Started Now
                <ArrowRight size={20} />
              </Button>
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-8 px-4 bg-white border-t border-gray-100">
        <div className="max-w-6xl mx-auto text-center">
          <div className="flex items-center justify-center gap-2 mb-4">
            <span className="text-2xl japanese">あ</span>
            <span className="text-lg font-bold text-[#333]">Hiragana Master</span>
          </div>
          <p className="text-gray-400 text-sm">
            © 2024 Hiragana Master. Learn Japanese the easy way.
          </p>
        </div>
      </footer>
    </div>
  );
}
