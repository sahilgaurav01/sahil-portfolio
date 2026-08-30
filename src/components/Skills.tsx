import { motion } from 'framer-motion';
import { Code, Server, Database, Cloud, Terminal, Cpu } from 'lucide-react';
import { skillCategories } from '../data/portfolioData';

const icons = [Code, Server, Database, Cloud, Terminal, Cpu];
const glows = [
  'group-hover:border-accent-blue/40 group-hover:glow-blue',
  'group-hover:border-accent-cyan/40 group-hover:glow-cyan',
  'group-hover:border-accent-purple/40 group-hover:glow-purple',
  'group-hover:border-accent-blue/40 group-hover:glow-blue',
  'group-hover:border-accent-cyan/40 group-hover:glow-cyan',
  'group-hover:border-accent-purple/40 group-hover:glow-purple'
];

const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.1
    }
  }
};

const cardVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: 'easeOut' as const }
  }
};

const badgeVariants = {
  hidden: { opacity: 0, scale: 0.9 },
  visible: { opacity: 1, scale: 1, transition: { duration: 0.3 } }
};

export default function Skills() {
  return (
    <section id="skills" className="relative py-24 bg-bg-dark border-b border-white/5 overflow-hidden">
      {/* Background blur decorative element */}
      <div className="absolute top-1/3 right-1/4 w-96 h-96 rounded-full bg-accent-cyan/5 blur-[130px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        
        {/* Section Header */}
        <div className="flex flex-col items-start mb-16">
          <div className="flex items-center gap-2 text-xs font-mono text-accent-cyan tracking-wider uppercase mb-1">
            <span>02 . Core Stack</span>
          </div>
          <h2 className="font-heading text-3xl md:text-4xl font-bold text-white tracking-tight">
            Technical Expertise
          </h2>
          <div className="h-[2px] w-20 bg-gradient-to-r from-accent-blue to-accent-cyan mt-2" />
        </div>

        {/* Skill Card Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {skillCategories.map((category, index) => {
            const Icon = icons[index % icons.length];
            const glowClass = glows[index % glows.length];

            return (
              <motion.div
                key={index}
                variants={cardVariants}
                className={`relative group p-6 rounded-2xl glass-panel border border-white/5 shadow-xl transition-all duration-300 ${glowClass}`}
              >
                {/* Visual card header */}
                <div className="flex items-center gap-3 mb-6">
                  <div className="p-2.5 rounded-xl bg-white/[0.03] border border-white/10 text-accent-cyan group-hover:text-white group-hover:bg-gradient-to-tr group-hover:from-accent-blue group-hover:to-accent-cyan transition-all duration-300">
                    <Icon size={20} />
                  </div>
                  <h3 className="font-heading text-lg font-bold text-white tracking-tight">
                    {category.title}
                  </h3>
                </div>

                {/* Badges container */}
                <div className="flex flex-wrap gap-2.5">
                  {category.skills.map((skill, sIdx) => (
                    <motion.div
                      key={sIdx}
                      variants={badgeVariants}
                      whileHover={{ scale: 1.05 }}
                      className="px-3 py-1.5 rounded-lg bg-white/[0.02] border border-white/5 hover:border-white/15 text-xs text-gray-300 hover:text-white font-mono flex items-center gap-1.5 transition-colors cursor-default"
                    >
                      <span>{skill.name}</span>
                      {skill.level && (
                        <span className="inline-flex items-center px-1.5 py-0.5 rounded text-[9px] font-semibold bg-accent-blue/10 text-accent-cyan border border-accent-blue/20">
                          <span className="w-1 h-1 rounded-full bg-accent-cyan animate-pulse mr-1" />
                          {skill.level}
                        </span>
                      )}
                    </motion.div>
                  ))}
                </div>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
