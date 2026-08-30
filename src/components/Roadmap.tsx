import { motion } from 'framer-motion';
import { CheckCircle2, RefreshCw, Eye, ArrowRight } from 'lucide-react';
import { roadmap, personalInfo } from '../data/portfolioData';

const statusIcons = {
  completed: <CheckCircle2 size={16} className="text-emerald-400" />,
  improving: <RefreshCw size={16} className="text-accent-cyan animate-spin" style={{ animationDuration: '4s' }} />,
  future: <Eye size={16} className="text-accent-purple" />
};

const statusGlows = {
  completed: 'border-emerald-500/20 hover:border-emerald-500/40 hover:glow-green',
  improving: 'border-accent-cyan/20 hover:border-accent-cyan/40 hover:glow-cyan',
  future: 'border-accent-purple/20 hover:border-accent-purple/40 hover:glow-purple'
};

const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.15
    }
  }
};

const cardVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: 'easeOut' as const } }
};

export default function Roadmap() {
  return (
    <section id="roadmap" className="relative py-24 bg-bg-dark border-b border-white/5 overflow-hidden">
      {/* Background visual detail */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[600px] h-[300px] rounded-full bg-accent-purple/[0.01] blur-[150px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        
        {/* Section Header */}
        <div className="flex flex-col items-start mb-16">
          <div className="flex items-center gap-2 text-xs font-mono text-accent-cyan tracking-wider uppercase mb-1">
            <span>07 . Path Forward</span>
          </div>
          <h2 className="font-heading text-3xl md:text-4xl font-bold text-white tracking-tight">
            Learning Roadmap & Vision
          </h2>
          <div className="h-[2px] w-20 bg-gradient-to-r from-accent-blue to-accent-cyan mt-2" />
        </div>

        {/* Roadmap Columns Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
          className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-16 text-left"
        >
          {roadmap.map((phase, index) => (
            <motion.div
              key={phase.title}
              variants={cardVariants}
              className={`p-6 rounded-2xl glass-panel border flex flex-col justify-between shadow-xl transition-all duration-300 ${statusGlows[phase.status]}`}
            >
              <div>
                {/* Column Header */}
                <div className="flex items-center justify-between mb-6 pb-4 border-b border-white/5">
                  <h3 className="font-heading text-base font-bold text-white tracking-tight">
                    {phase.title}
                  </h3>
                  <div className="p-2 rounded-lg bg-white/[0.03] border border-white/10">
                    {statusIcons[phase.status]}
                  </div>
                </div>

                {/* Checklist items */}
                <ul className="space-y-3">
                  {phase.items.map((item, iIdx) => (
                    <li key={iIdx} className="flex items-start gap-2.5 text-xs text-gray-300 font-sans leading-relaxed">
                      <div className="mt-0.5 flex-shrink-0">
                        {phase.status === 'completed' && <div className="w-1.5 h-1.5 rounded-full bg-emerald-400 mt-1" />}
                        {phase.status === 'improving' && <div className="w-1.5 h-1.5 rounded-full bg-accent-cyan mt-1 animate-ping" />}
                        {phase.status === 'future' && <div className="w-1.5 h-1.5 rounded-full bg-accent-purple mt-1" />}
                      </div>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Status specific footer notice */}
              <div className="mt-8 pt-4 border-t border-white/5 text-[9px] font-mono text-gray-500 uppercase tracking-widest flex items-center justify-between">
                <span>Phase 0{index + 1}</span>
                <span className="flex items-center gap-1">
                  {phase.status === 'completed' && 'Familiarized'}
                  {phase.status === 'improving' && 'Active learning'}
                  {phase.status === 'future' && 'Planned exploration'}
                  <ArrowRight size={8} />
                </span>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Learning philosophy quote badge */}
        <div className="max-w-2xl mx-auto p-6 rounded-2xl glass-panel border border-white/5 bg-gradient-to-r from-accent-blue/[0.01] to-accent-cyan/[0.01]">
          <p className="font-mono text-xs md:text-sm text-gray-400 leading-relaxed italic">
            "{personalInfo.learningPhilosophy}"
          </p>
        </div>
      </div>
    </section>
  );
}
