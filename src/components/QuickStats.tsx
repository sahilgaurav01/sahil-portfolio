import { motion } from 'framer-motion';
import { Award, Code2, Cloud, Users } from 'lucide-react';
import { quickStats } from '../data/portfolioData';

const icons = [Award, Code2, Cloud, Users];
const colors = [
  'from-accent-blue to-accent-cyan hover:glow-blue',
  'from-accent-cyan to-accent-purple hover:glow-cyan',
  'from-accent-purple to-accent-blue hover:glow-purple',
  'from-accent-blue to-accent-purple hover:glow-blue'
];

const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.1
    }
  }
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: 'easeOut' as const } }
};

export default function QuickStats() {
  return (
    <section className="relative z-20 py-8 bg-bg-dark border-y border-white/5">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-50px' }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6"
        >
          {quickStats.map((stat, index) => {
            const IconComponent = icons[index % icons.length];
            const colorClass = colors[index % colors.length];
            return (
              <motion.div
                key={index}
                variants={itemVariants}
                whileHover={{ y: -5, transition: { duration: 0.2 } }}
                className="relative group p-6 rounded-2xl glass-panel border border-white/5 shadow-lg overflow-hidden transition-all duration-300 cursor-default"
              >
                {/* Background glow block */}
                <div className="absolute inset-0 bg-gradient-to-br from-white/[0.01] to-white/[0.03] pointer-events-none" />
                <div className="absolute -top-12 -right-12 w-24 h-24 rounded-full bg-white/[0.02] group-hover:bg-white/[0.04] transition-colors duration-300" />

                <div className="flex items-start gap-4">
                  {/* Icon Block */}
                  <div className={`p-3 rounded-xl bg-gradient-to-tr ${colorClass.split(' ')[0]} ${colorClass.split(' ')[1]} text-white shadow-md`}>
                    <IconComponent size={20} />
                  </div>

                  {/* Text details */}
                  <div className="text-left space-y-1">
                    <p className="font-heading text-lg md:text-xl font-bold text-white tracking-tight leading-none">
                      {stat.value}
                    </p>
                    <p className="text-xs font-semibold text-gray-300 font-sans">
                      {stat.label}
                    </p>
                    <p className="text-[10px] text-gray-500 font-mono font-medium">
                      {stat.sub}
                    </p>
                  </div>
                </div>

                {/* Bottom Border Accent Line */}
                <div className={`absolute bottom-0 left-0 w-full h-[2px] bg-gradient-to-r ${colorClass.split(' ')[0]} ${colorClass.split(' ')[1]} opacity-50 group-hover:opacity-100 transition-opacity duration-300`} />
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
