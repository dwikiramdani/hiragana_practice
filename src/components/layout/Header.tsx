'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useProgress } from '@/lib/hooks/useProgress';
import { Flame, Star, BookOpen, LayoutDashboard, LogOut, Menu, X } from 'lucide-react';
import { useState } from 'react';

export default function Header() {
  const pathname = usePathname();
  const { progress } = useProgress();
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const isLandingPage = pathname === '/';
  const isAuthPage = pathname === '/login' || pathname === '/register';

  if (isLandingPage || isAuthPage) {
    return (
      <header className="fixed top-0 left-0 right-0 z-50 bg-white/80 backdrop-blur-md">
        <div className="max-w-6xl mx-auto px-4 py-4 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2">
            <span className="text-2xl japanese">あ</span>
            <span className="text-xl font-bold text-[#333]">Hiragana Master</span>
          </Link>
          <div className="flex items-center gap-4">
            <Link href="/login" className="text-gray-600 hover:text-[#333] font-medium">
              Login
            </Link>
            <Link
              href="/register"
              className="bg-[#F8C8DC] text-[#333] px-5 py-2 rounded-xl font-semibold hover:bg-[#E8A8C0] transition-colors"
            >
              Get Started
            </Link>
          </div>
        </div>
      </header>
    );
  }

  const navLinks = [
    { href: '/dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { href: '/lessons', label: 'Lessons', icon: BookOpen },
  ];

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-white/90 backdrop-blur-md shadow-sm">
      <div className="max-w-6xl mx-auto px-4 py-3 flex items-center justify-between">
        <Link href="/dashboard" className="flex items-center gap-2">
          <span className="text-2xl japanese">あ</span>
          <span className="text-xl font-bold text-[#333] hidden sm:block">Hiragana Master</span>
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center gap-6">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={`flex items-center gap-2 font-medium transition-colors ${
                pathname === link.href ? 'text-[#E8A8C0]' : 'text-gray-600 hover:text-[#333]'
              }`}
            >
              <link.icon size={18} />
              {link.label}
            </Link>
          ))}
        </nav>

        {/* Stats */}
        <div className="hidden md:flex items-center gap-4">
          <div className="flex items-center gap-1 text-[#FF9F43]">
            <Flame size={20} />
            <span className="font-bold">{progress.streak}</span>
          </div>
          <div className="flex items-center gap-1 text-[#F8C8DC]">
            <Star size={20} fill="#F8C8DC" />
            <span className="font-bold">{progress.xp}</span>
          </div>
          <Link
            href="/"
            className="text-gray-500 hover:text-gray-700"
            onClick={() => localStorage.removeItem('hiragana-progress')}
          >
            <LogOut size={20} />
          </Link>
        </div>

        {/* Mobile Menu Button */}
        <button
          className="md:hidden p-2"
          onClick={() => setIsMenuOpen(!isMenuOpen)}
        >
          {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Menu */}
      {isMenuOpen && (
        <div className="md:hidden bg-white border-t border-gray-100 px-4 py-4 space-y-4">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="flex items-center gap-2 py-2 text-gray-600"
              onClick={() => setIsMenuOpen(false)}
            >
              <link.icon size={18} />
              {link.label}
            </Link>
          ))}
          <div className="flex items-center gap-4 py-2 border-t border-gray-100">
            <div className="flex items-center gap-1 text-[#FF9F43]">
              <Flame size={20} />
              <span className="font-bold">{progress.streak}</span>
            </div>
            <div className="flex items-center gap-1 text-[#F8C8DC]">
              <Star size={20} fill="#F8C8DC" />
              <span className="font-bold">{progress.xp}</span>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
