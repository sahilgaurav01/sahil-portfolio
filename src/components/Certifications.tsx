import { motion } from 'framer-motion';
import { ShieldAlert, CheckCircle, ExternalLink, HelpCircle } from 'lucide-react';
import { certifications } from '../data/portfolioData';

export default function Certifications() {
  return (
    <section id="certifications" className="relative py-24 bg-bg-dark border-b border-white/5 overflow-hidden">
      {/* Background radial glow */}
      <div className="absolute top-1/3 right-1/4 w-80 h-80 rounded-full bg-accent-cyan/5 blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        
        {/* Section Header */}
        <div className="flex flex-col items-start mb-16">
          <div className="flex items-center gap-2 text-xs font-mono text-accent-cyan tracking-wider uppercase mb-1">
            <span>05 . Learning Paths</span>
          </div>
          <h2 className="font-heading text-3xl md:text-4xl font-bold text-white tracking-tight">
            Certifications & Training
          </h2>
          <div className="h-[2px] w-20 bg-gradient-to-r from-accent-blue to-accent-cyan mt-2" />
        </div>

        {/* Certifications Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
          {certifications.map((cert, index) => {
            const isInProgress = cert.date.toLowerCase().includes('in progress');
            
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-50px' }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                whileHover={{ y: -4, transition: { duration: 0.2 } }}
                className="relative group p-6 rounded-2xl glass-panel border border-white/5 flex flex-col justify-between shadow-xl transition-all duration-300 hover:border-accent-purple/20 hover:glow-purple text-left"
              >
                {/* Accent Background Highlights */}
                <div className="absolute inset-0 bg-gradient-to-b from-white/[0.005] to-white/[0.015] pointer-events-none" />

                <div className="space-y-4">
                  {/* Top line: Issuer & Status */}
                  <div className="flex justify-between items-start">
                    <span className="text-xs font-mono text-accent-cyan font-bold bg-accent-cyan/5 px-2.5 py-1 rounded border border-accent-cyan/10">
                      {cert.issuer}
                    </span>
                    
                    {isInProgress ? (
                      <span className="flex items-center gap-1 text-[10px] font-mono text-amber-400 font-bold bg-amber-400/5 px-2 py-0.5 rounded border border-amber-400/10 animate-pulse">
                        <HelpCircle size={10} />
                        In Progress
                      </span>
                    ) : (
                      <span className="flex items-center gap-1 text-[10px] font-mono text-emerald-400 font-bold bg-emerald-400/5 px-2 py-0.5 rounded border border-emerald-400/10">
                        <CheckCircle size={10} />
                        Verified Learning
                      </span>
                    )}
                  </div>

                  {/* Certification Title */}
                  <div>
                    <h3 className="font-heading text-lg font-bold text-white tracking-tight leading-snug group-hover:text-accent-cyan transition-colors">
                      {cert.title}
                    </h3>
                    <p className="text-[10px] font-mono text-gray-500 mt-1">
                      Organization: {cert.issuer} | Timeline: {cert.date}
                    </p>
                  </div>

                  {/* Description */}
                  <p className="text-xs text-gray-400 font-sans leading-relaxed">
                    {cert.description}
                  </p>
                </div>

                {/* Footer link section (Placeholder instructions) */}
                <div className="mt-6 pt-4 border-t border-white/5">
                  {cert.credentialUrl ? (
                    <a
                      href={cert.credentialUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 text-xs font-semibold text-white hover:text-accent-cyan transition-colors cursor-pointer"
                    >
                      <span>View Credential</span>
                      <ExternalLink size={12} />
                    </a>
                  ) : (
                    <div className="flex items-center gap-2 p-2.5 rounded bg-white/[0.02] border border-dashed border-white/10 text-[10px] font-mono text-gray-500">
                      <ShieldAlert size={12} className="text-gray-600 flex-shrink-0" />
                      <span>
                        Credential Link Placeholder (Update in{' '}
                        <code className="bg-white/5 px-1 py-0.5 rounded text-gray-400">portfolioData.ts</code>)
                      </span>
                    </div>
                  )}
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
