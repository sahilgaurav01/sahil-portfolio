import { motion } from 'framer-motion';
import { GraduationCap, Award, Calendar, MapPin } from 'lucide-react';
import { educationList } from '../data/portfolioData';

export default function Education() {
  return (
    <section id="education" className="relative py-24 bg-bg-dark border-b border-white/5 overflow-hidden">
      {/* Background soft glow */}
      <div className="absolute top-1/2 left-2/3 -translate-x-1/2 -translate-y-1/2 w-80 h-80 rounded-full bg-accent-blue/5 blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        
        {/* Section Header */}
        <div className="flex flex-col items-start mb-16">
          <div className="flex items-center gap-2 text-xs font-mono text-accent-cyan tracking-wider uppercase mb-1">
            <span>06 . Qualifications</span>
          </div>
          <h2 className="font-heading text-3xl md:text-4xl font-bold text-white tracking-tight">
            Academic Education
          </h2>
          <div className="h-[2px] w-20 bg-gradient-to-r from-accent-blue to-accent-cyan mt-2" />
        </div>

        {/* Timeline Layout */}
        <div className="max-w-3xl mx-auto text-left relative pl-6 md:pl-8 border-l border-white/10 py-2 space-y-12">
          {educationList.map((edu, index) => (
            <div key={index} className="relative">
              {/* Timeline Dot Indicator */}
              <div className="absolute -left-[31px] md:-left-[39px] top-6 flex items-center justify-center">
                <div className="w-6 h-6 rounded-full bg-bg-dark border-2 border-accent-cyan flex items-center justify-center shadow-md">
                  <div className="w-2 h-2 rounded-full bg-accent-cyan" />
                </div>
              </div>

              {/* Education Item Card */}
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: '-100px' }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="relative group p-6 md:p-8 rounded-2xl glass-panel border border-white/5 shadow-xl transition-all duration-300 hover:border-accent-cyan/20 hover:glow-cyan"
              >
                {/* Background design highlights */}
                <div className="absolute inset-0 bg-gradient-to-br from-accent-cyan/[0.005] to-accent-blue/[0.015] pointer-events-none" />

                <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-4">
                  {/* Institution details */}
                  <div className="flex items-start gap-4">
                    <div className="p-3 rounded-xl bg-white/[0.03] border border-white/10 text-accent-cyan group-hover:text-white group-hover:bg-gradient-to-tr group-hover:from-accent-blue group-hover:to-accent-cyan transition-colors duration-300">
                      <GraduationCap size={24} />
                    </div>
                    <div>
                      <h3 className="font-heading text-lg md:text-xl font-bold text-white tracking-tight leading-none mb-1.5">
                        {edu.institution}
                      </h3>
                      <p className="text-sm font-semibold text-gray-300 font-sans leading-none">
                        {edu.degree}
                      </p>
                    </div>
                  </div>

                  {/* Timeline Status */}
                  <div className="flex items-center gap-1.5 text-xs text-accent-cyan font-mono bg-accent-cyan/15 px-2.5 py-1 rounded border border-accent-cyan/20 font-bold self-start md:self-auto">
                    <Calendar size={14} className="text-accent-cyan" />
                    <span>{edu.timeline}</span>
                  </div>
                </div>

                {/* Content Details */}
                <div className="space-y-4 pt-4 border-t border-white/5">
                  <div className="flex flex-wrap gap-4 text-xs font-mono text-gray-400">
                    <div className="flex items-center gap-1.5">
                      <Award size={14} className="text-accent-blue" />
                      <span>{edu.cgpa}</span>
                    </div>
                    <div className="flex items-center gap-1.5">
                      <MapPin size={14} className="text-accent-purple" />
                      <span>{edu.location}</span>
                    </div>
                  </div>

                  <p className="text-xs md:text-sm text-gray-400 font-sans leading-relaxed">
                    {edu.details}
                  </p>
                </div>
              </motion.div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
