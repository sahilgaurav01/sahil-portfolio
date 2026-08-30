import { motion } from 'framer-motion';
import { Network, Terminal, CloudLightning, Calendar, Award } from 'lucide-react';
import { experience } from '../data/portfolioData';

export default function Experience() {
  return (
    <section id="experience" className="relative py-24 bg-bg-dark border-b border-white/5 overflow-hidden">
      {/* Background visual decoration */}
      <div className="absolute top-1/2 left-1/4 -translate-x-1/2 -translate-y-1/2 w-72 h-72 rounded-full bg-accent-blue/5 blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        
        {/* Section Header */}
        <div className="flex flex-col items-start mb-16">
          <div className="flex items-center gap-2 text-xs font-mono text-accent-cyan tracking-wider uppercase mb-1">
            <span>04 . Roles & Activities</span>
          </div>
          <h2 className="font-heading text-3xl md:text-4xl font-bold text-white tracking-tight">
            Experience & Activities
          </h2>
          <div className="h-[2px] w-20 bg-gradient-to-r from-accent-blue to-accent-cyan mt-2" />
        </div>

        {/* Experience Cards Layout */}
        <div className="max-w-3xl mx-auto">
          {experience.map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-100px' }}
              transition={{ duration: 0.5 }}
              whileHover={{ y: -4, transition: { duration: 0.2 } }}
              className="relative group p-6 md:p-8 rounded-2xl glass-panel border border-white/5 shadow-xl transition-all duration-300 hover:border-accent-blue/20 hover:glow-blue"
            >
              {/* Highlight background */}
              <div className="absolute inset-0 bg-gradient-to-br from-accent-blue/[0.005] to-accent-cyan/[0.015] pointer-events-none" />
              
              {/* AWS Cloud Club Themed Badge */}
              <div className="absolute -top-3 -right-3 md:-top-4 md:-right-4 px-3 py-1 bg-gradient-to-r from-amber-500 to-orange-600 rounded-lg text-[9px] font-mono font-bold tracking-widest text-white shadow-md uppercase">
                AWS Student Club
              </div>

              <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6 pb-6 border-b border-white/5">
                <div className="flex items-center gap-4 text-left">
                  <div className="p-3 rounded-xl bg-white/[0.03] border border-white/10 text-accent-cyan group-hover:text-white group-hover:bg-gradient-to-tr group-hover:from-accent-blue group-hover:to-accent-cyan transition-colors duration-300">
                    <Network size={24} />
                  </div>
                  <div>
                    <h3 className="font-heading text-xl font-bold text-white tracking-tight leading-none mb-1.5">
                      {item.organization}
                    </h3>
                    <p className="text-sm font-semibold text-accent-cyan font-sans leading-none">
                      {item.role}
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-1.5 text-xs text-gray-500 font-mono self-start md:self-auto">
                  <Calendar size={14} className="text-gray-600" />
                  <span>{item.timeline}</span>
                </div>
              </div>

              {/* Description */}
              <div className="space-y-4 text-left">
                <p className="text-sm md:text-base text-gray-300 font-sans leading-relaxed">
                  {item.description}
                </p>

                {/* Cloud club activities listing */}
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-4">
                  <div className="flex items-center gap-2 p-3 rounded-lg bg-white/[0.01] border border-white/5">
                    <CloudLightning size={14} className="text-orange-500 flex-shrink-0" />
                    <span className="text-[11px] font-mono text-gray-400">AWS Tech Stack</span>
                  </div>
                  <div className="flex items-center gap-2 p-3 rounded-lg bg-white/[0.01] border border-white/5">
                    <Terminal size={14} className="text-accent-blue flex-shrink-0" />
                    <span className="text-[11px] font-mono text-gray-400">Cloud Operations</span>
                  </div>
                  <div className="flex items-center gap-2 p-3 rounded-lg bg-white/[0.01] border border-white/5">
                    <Award size={14} className="text-accent-cyan flex-shrink-0" />
                    <span className="text-[11px] font-mono text-gray-400">Developer Network</span>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
