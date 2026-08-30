import { motion } from 'framer-motion';
import { Terminal, Cpu, Database, Award } from 'lucide-react';
import { personalInfo } from '../data/portfolioData';
import profileImg from '../assets/profile.png';

export default function About() {
  return (
    <section id="about" className="relative py-24 bg-bg-dark border-b border-white/5 overflow-hidden">
      {/* Subtle background glow */}
      <div className="absolute top-1/2 left-3/4 -translate-x-1/2 -translate-y-1/2 w-80 h-80 rounded-full bg-accent-purple/5 blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        {/* Section Title */}
        <div className="flex flex-col items-start mb-12">
          <div className="flex items-center gap-2 text-xs font-mono text-accent-cyan tracking-wider uppercase mb-1">
            <span>01 . About Me</span>
          </div>
          <h2 className="font-heading text-3xl md:text-4xl font-bold text-white tracking-tight">
            Engineering Solutions
          </h2>
          <div className="h-[2px] w-20 bg-gradient-to-r from-accent-blue to-accent-cyan mt-2" />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Left: Professional Bio */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-6 space-y-6 text-left"
          >
            <div className="flex flex-col sm:flex-row gap-6 items-center sm:items-start pb-4 border-b border-white/5">
              {/* Profile Image card */}
              <div className="w-24 h-24 sm:w-28 sm:h-28 rounded-2xl overflow-hidden border border-white/10 shadow-lg flex-shrink-0 relative group bg-surface-dark">
                <div className="absolute inset-0 bg-gradient-to-tr from-accent-blue/15 to-accent-cyan/15 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />
                <img
                  src={profileImg}
                  alt={personalInfo.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
              </div>

              {/* Title / Description */}
              <div className="space-y-3 flex-grow text-center sm:text-left">
                <h3 className="font-heading text-xl md:text-2xl font-bold text-white tracking-tight">
                  A computer science student building cloud-native solutions.
                </h3>
                {/* Active indicator */}
                <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-accent-cyan/10 text-accent-cyan border border-accent-cyan/20 text-[10px] font-mono font-semibold">
                  <span className="w-1.5 h-1.5 rounded-full bg-accent-cyan animate-pulse" />
                  LPU Student & Aspiring Dev
                </div>
              </div>
            </div>

            <p className="text-gray-400 font-sans leading-relaxed">
              {personalInfo.detailedAbout}
            </p>

            <p className="text-gray-400 font-sans leading-relaxed">
              {personalInfo.learningPhilosophy}
            </p>

            {/* Micro Highlights */}
            <div className="grid grid-cols-2 gap-4 pt-4">
              <div className="flex items-center gap-3 p-3 rounded-xl bg-white/[0.02] border border-white/5">
                <Terminal size={18} className="text-accent-blue" />
                <span className="text-xs font-mono text-gray-300 font-semibold">Linux & Shell</span>
              </div>
              <div className="flex items-center gap-3 p-3 rounded-xl bg-white/[0.02] border border-white/5">
                <Database size={18} className="text-accent-cyan" />
                <span className="text-xs font-mono text-gray-300 font-semibold">PostgreSQL & SQL</span>
              </div>
              <div className="flex items-center gap-3 p-3 rounded-xl bg-white/[0.02] border border-white/5">
                <Cpu size={18} className="text-accent-purple" />
                <span className="text-xs font-mono text-gray-300 font-semibold">C++ & Python</span>
              </div>
              <div className="flex items-center gap-3 p-3 rounded-xl bg-white/[0.02] border border-white/5">
                <Award size={18} className="text-accent-blue" />
                <span className="text-xs font-mono text-gray-300 font-semibold">AWS Community</span>
              </div>
            </div>

            {/* Tagline quote block */}
            <div className="border-l-2 border-accent-cyan pl-4 py-1 italic text-sm text-gray-400 font-sans bg-white/[0.01]">
              "{personalInfo.mindsetQuote}"
            </div>
          </motion.div>

          {/* Right: Coding easter egg code-editor panel */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="lg:col-span-6 relative"
          >
            <div className="absolute inset-0 bg-accent-cyan/5 rounded-2xl blur-lg pointer-events-none" />
            
            <div className="relative glass-panel rounded-2xl border border-white/10 overflow-hidden shadow-xl">
              {/* Top editor border */}
              <div className="flex items-center justify-between px-4 py-2 bg-surface-dark border-b border-white/5">
                <div className="flex items-center gap-2">
                  <div className="w-2.5 h-2.5 rounded-full bg-[#ff5f56]" />
                  <div className="w-2.5 h-2.5 rounded-full bg-[#ffbd2e]" />
                  <div className="w-2.5 h-2.5 rounded-full bg-[#27c93f]" />
                </div>
                <span className="text-xs font-mono text-gray-500">developer.ts</span>
                <div className="w-10" />
              </div>

              {/* Code lines */}
              <div className="p-6 font-mono text-xs md:text-sm text-left bg-[#05070f] leading-relaxed overflow-x-auto">
                <div className="flex gap-4">
                  <span className="text-gray-600 select-none border-r border-white/5 pr-3 text-right w-6">1</span>
                  <span>
                    <span className="text-accent-purple">const</span> <span className="text-blue-400">developer</span> = &#123;
                  </span>
                </div>
                <div className="flex gap-4">
                  <span className="text-gray-600 select-none border-r border-white/5 pr-3 text-right w-6">2</span>
                  <span className="pl-4">
                    <span className="text-gray-300">name</span>: <span className="text-emerald-400">"Sahil Gaurav"</span>,
                  </span>
                </div>
                <div className="flex gap-4">
                  <span className="text-gray-600 select-none border-r border-white/5 pr-3 text-right w-6">3</span>
                  <span className="pl-4">
                    <span className="text-gray-300">role</span>: <span className="text-emerald-400">"Software Engineering Aspirant"</span>,
                  </span>
                </div>
                <div className="flex gap-4">
                  <span className="text-gray-600 select-none border-r border-white/5 pr-3 text-right w-6">4</span>
                  <span className="pl-4">
                    <span className="text-gray-300">languages</span>: [<span className="text-emerald-400">"C"</span>, <span className="text-emerald-400">"C++"</span>, <span className="text-emerald-400">"Python"</span>, <span className="text-emerald-400">"SQL"</span>],
                  </span>
                </div>
                <div className="flex gap-4">
                  <span className="text-gray-600 select-none border-r border-white/5 pr-3 text-right w-6">5</span>
                  <span className="pl-4">
                    <span className="text-gray-300">interests</span>: [<span className="text-emerald-400">"Cloud"</span>, <span className="text-emerald-400">"Backend"</span>, <span className="text-emerald-400">"DSA"</span>, <span className="text-emerald-400">"Linux"</span>],
                  </span>
                </div>
                <div className="flex gap-4">
                  <span className="text-gray-600 select-none border-r border-white/5 pr-3 text-right w-6">6</span>
                  <span className="pl-4">
                    <span className="text-gray-300">mindset</span>: <span className="text-emerald-400">"Always Learning"</span>,
                  </span>
                </div>
                <div className="flex gap-4">
                  <span className="text-gray-600 select-none border-r border-white/5 pr-3 text-right w-6">7</span>
                  <span className="pl-4">
                    <span className="text-gray-300">philosophy</span>: <span className="text-emerald-400">"Learn → Build → Solve → Grow"</span>
                  </span>
                </div>
                <div className="flex gap-4">
                  <span className="text-gray-600 select-none border-r border-white/5 pr-3 text-right w-6">8</span>
                  <span>&#125;;</span>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
