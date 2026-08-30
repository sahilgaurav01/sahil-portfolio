import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, MessageSquare, Terminal as TerminalIcon, FileText } from 'lucide-react';
import { personalInfo } from '../data/portfolioData';

// Custom typewriter typing effect
function TypewriterEffect({ words }: { words: string[] }) {
  const [currentWordIndex, setCurrentWordIndex] = useState(0);
  const [currentText, setCurrentText] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    let timer: ReturnType<typeof setTimeout>;
    const activeWord = words[currentWordIndex];
    const typingSpeed = isDeleting ? 40 : 80;

    if (!isDeleting && currentText === activeWord) {
      // Pause when word is completely typed
      timer = setTimeout(() => setIsDeleting(true), 1500);
    } else if (isDeleting && currentText === '') {
      setIsDeleting(false);
      setCurrentWordIndex((prev) => (prev + 1) % words.length);
    } else {
      timer = setTimeout(() => {
        setCurrentText((prev) =>
          isDeleting
            ? activeWord.substring(0, prev.length - 1)
            : activeWord.substring(0, prev.length + 1)
        );
      }, typingSpeed);
    }

    return () => clearTimeout(timer);
  }, [currentText, isDeleting, currentWordIndex, words]);

  return (
    <span className="text-transparent bg-clip-text bg-gradient-to-r from-accent-blue via-accent-cyan to-accent-purple font-semibold">
      {currentText}
      <span className="text-accent-cyan animate-pulse">|</span>
    </span>
  );
}

export default function Hero() {
  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      const offset = 80;
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = element.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  };

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center pt-24 pb-16 overflow-hidden bg-bg-dark"
    >
      {/* Background Gradients */}
      <div className="absolute top-1/4 left-1/4 -translate-x-1/2 -translate-y-1/2 w-96 h-96 rounded-full bg-accent-blue/10 blur-[120px] pointer-events-none animate-pulse-slow" />
      <div className="absolute bottom-1/4 right-1/4 translate-x-1/2 translate-y-1/2 w-96 h-96 rounded-full bg-accent-cyan/10 blur-[120px] pointer-events-none animate-pulse-slow" style={{ animationDelay: '4s' }} />

      {/* Grid Pattern overlay */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff03_1px,transparent_1px),linear-gradient(to_bottom,#ffffff03_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 w-full grid grid-cols-1 lg:grid-cols-12 gap-12 items-center relative z-10">
        
        {/* Left Text details */}
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, ease: 'easeOut' }}
          className="lg:col-span-7 space-y-6 text-left"
        >
          {/* Badge */}
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-accent-blue/10 border border-accent-blue/20 text-accent-blue text-xs font-semibold tracking-wider font-mono">
            <span className="w-1.5 h-1.5 rounded-full bg-accent-blue animate-ping" />
            {personalInfo.badge}
          </div>

          {/* Heading */}
          <h1 className="font-heading text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight text-white leading-none">
            Hi, I'm <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-white via-white to-gray-400">
              {personalInfo.name}
            </span>
          </h1>

          {/* Rotating Statements */}
          <div className="text-xl md:text-2xl font-mono text-gray-300 h-10 flex items-center">
            <span className="text-gray-500 mr-2">&gt;</span>
            <TypewriterEffect words={personalInfo.taglines} />
          </div>

          {/* Description */}
          <p className="text-base md:text-lg text-gray-400 max-w-xl font-sans leading-relaxed">
            {personalInfo.bio}
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 pt-4">
            <button
              onClick={() => scrollToSection('projects')}
              className="flex items-center justify-center gap-2 font-semibold px-6 py-3.5 bg-gradient-to-r from-accent-blue to-accent-cyan hover:brightness-110 text-white rounded-xl shadow-lg hover:shadow-accent-cyan/15 transition-all cursor-pointer group"
            >
              <span>View My Projects</span>
              <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform duration-300" />
            </button>

            <button
              onClick={() => scrollToSection('contact')}
              className="flex items-center justify-center gap-2 font-semibold px-6 py-3.5 glass-panel text-white hover:bg-white/5 rounded-xl border border-white/10 hover:border-white/20 transition-all cursor-pointer"
            >
              <MessageSquare size={18} className="text-accent-cyan" />
              <span>Connect With Me</span>
            </button>

            <a
              href={personalInfo.cvUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-2 font-semibold px-6 py-3.5 glass-panel text-white hover:bg-white/5 rounded-xl border border-white/10 hover:border-white/20 transition-all cursor-pointer"
            >
              <FileText size={18} className="text-accent-cyan" />
              <span>Download CV</span>
            </a>
          </div>

          {/* Social icons */}
          <div className="flex items-center gap-4 pt-4 text-gray-500">
            <span className="text-xs font-mono tracking-wider uppercase text-gray-600">Find me on</span>
            <div className="h-[1px] w-12 bg-white/10" />
            <a
              href={personalInfo.github}
              target="_blank"
              rel="noopener noreferrer"
              className="p-2.5 rounded-lg glass-panel hover:text-white transition-colors cursor-pointer border border-white/5"
              aria-label="GitHub"
            >
              <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
                <path d="M9 18c-4.51 2-5-2-7-2" />
              </svg>
            </a>
            <a
              href={personalInfo.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="p-2.5 rounded-lg glass-panel hover:text-white transition-colors cursor-pointer border border-white/5"
              aria-label="LinkedIn"
            >
              <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
                <rect x="2" y="9" width="4" height="12" />
                <circle cx="4" cy="4" r="2" />
              </svg>
            </a>
          </div>
        </motion.div>

        {/* Right Visual (Interactive Developer Terminal) */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.2, ease: 'easeOut' }}
          className="lg:col-span-5 relative w-full max-w-lg mx-auto"
        >
          {/* Outer glowing frame */}
          <div className="absolute inset-0 bg-gradient-to-tr from-accent-blue/10 via-accent-cyan/10 to-accent-purple/10 rounded-2xl blur-xl" />
          
          <div className="relative glass-panel rounded-2xl border border-white/10 overflow-hidden shadow-2xl">
            {/* Terminal Top Bar */}
            <div className="flex items-center justify-between px-4 py-3 bg-surface-dark/90 border-b border-white/5">
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-full bg-[#ff5f56]" />
                <div className="w-3 h-3 rounded-full bg-[#ffbd2e]" />
                <div className="w-3 h-3 rounded-full bg-[#27c93f]" />
              </div>
              <div className="flex items-center gap-1.5 text-xs text-gray-400 font-mono">
                <TerminalIcon size={12} className="text-accent-cyan" />
                <span>sahil-terminal</span>
              </div>
              <div className="w-12" /> {/* spacer */}
            </div>

            {/* Terminal Body */}
            <div className="p-6 font-mono text-left text-sm space-y-4 bg-bg-dark/95 leading-relaxed">
              <div>
                <span className="text-accent-cyan">sahil@developer</span>
                <span className="text-gray-400">:</span>
                <span className="text-accent-purple">~</span>
                <span className="text-gray-200">$</span>{' '}
                <span className="text-white">whoami</span>
              </div>
              
              <div className="pl-4 space-y-1 text-gray-300">
                <p className="text-white font-bold">{personalInfo.name}</p>
                <p className="text-accent-blue text-xs font-semibold">{personalInfo.badge}</p>
                <div className="pt-2 text-xs text-gray-400 space-y-0.5">
                  <p className="flex items-center gap-2"><span className="text-accent-cyan">&gt;</span> Python</p>
                  <p className="flex items-center gap-2"><span className="text-accent-cyan">&gt;</span> C++</p>
                  <p className="flex items-center gap-2"><span className="text-accent-cyan">&gt;</span> C</p>
                  <p className="flex items-center gap-2"><span className="text-accent-cyan">&gt;</span> SQL</p>
                  <p className="flex items-center gap-2"><span className="text-accent-cyan">&gt;</span> Linux</p>
                  <p className="flex items-center gap-2"><span className="text-accent-cyan">&gt;</span> Cloud</p>
                </div>
              </div>

              <div className="pt-2">
                <span className="text-accent-cyan">sahil@developer</span>
                <span className="text-gray-400">:</span>
                <span className="text-accent-purple">~</span>
                <span className="text-gray-200">$</span>{' '}
                <span className="text-white">cat mindset.txt</span>
              </div>

              <div className="pl-4 text-emerald-400 text-xs font-medium">
                "Building. Learning. Shipping."
              </div>

              <div className="pt-1 flex items-center">
                <span className="text-accent-cyan">sahil@developer</span>
                <span className="text-gray-400">:</span>
                <span className="text-accent-purple">~</span>
                <span className="text-gray-200">$</span>{' '}
                <span className="w-2 h-4 bg-white animate-pulse inline-block ml-1" />
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
