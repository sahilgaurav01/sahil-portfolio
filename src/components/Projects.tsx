import { motion } from 'framer-motion';
import { ExternalLink, ShieldCheck, Cpu, Code2, GitMerge } from 'lucide-react';
import { projects } from '../data/portfolioData';

// Sub-component for AI Research Assistant Backend Architecture Visual
function BackendArchitectureVisual() {
  return (
    <div className="w-full h-48 bg-bg-dark rounded-xl border border-white/5 relative p-4 flex flex-col justify-between overflow-hidden text-[10px] font-mono select-none">
      {/* Background grids */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(59,130,246,0.05),transparent_60%)]" />
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff01_1px,transparent_1px),linear-gradient(to_bottom,#ffffff01_1px,transparent_1px)] bg-[size:1.5rem_1.5rem]" />
      
      {/* Title */}
      <div className="flex items-center justify-between text-gray-500 border-b border-white/5 pb-1 relative z-10">
        <span className="flex items-center gap-1 font-bold text-accent-cyan"><Code2 size={10} /> modular_architecture.py</span>
        <span className="text-[8px] bg-accent-blue/15 px-1.5 py-0.5 rounded text-accent-blue font-semibold">FastAPI v0.110+</span>
      </div>

      {/* Architecture Blocks */}
      <div className="grid grid-cols-5 gap-1.5 items-center my-auto relative z-10 text-center">
        {/* Client Layer */}
        <div className="p-1.5 rounded bg-white/5 border border-white/10 text-gray-400">
          <p className="font-bold text-white">Client</p>
          <span className="text-[7px]">JSON Req</span>
        </div>

        <div className="text-accent-blue text-center font-bold">→</div>

        {/* Router & Security Layer */}
        <div className="p-1.5 rounded bg-accent-blue/10 border border-accent-blue/20 text-accent-blue col-span-2 relative">
          <p className="font-bold">Router & Auth</p>
          <span className="text-[7px] text-gray-400 block mt-0.5">FastAPI APIRouter</span>
          <span className="text-[7px] text-emerald-400 flex items-center justify-center gap-0.5 mt-0.5 font-bold">
            <ShieldCheck size={8} /> JWT (bcrypt)
          </span>
          {/* Decorative glowing dot */}
          <span className="absolute top-1 right-1 w-1.5 h-1.5 rounded-full bg-accent-cyan animate-pulse" />
        </div>

        <div className="text-accent-cyan text-center font-bold">→</div>

        {/* ORM & DB Layer */}
        <div className="p-1.5 rounded bg-accent-purple/10 border border-accent-purple/20 text-accent-purple">
          <p className="font-bold">Database</p>
          <span className="text-[7px] text-gray-400">SQLAlchemy</span>
          <span className="text-[7px] text-accent-cyan block font-bold">PostgreSQL</span>
        </div>
      </div>

      {/* Footer statistics */}
      <div className="flex items-center justify-between text-[8px] text-gray-600 border-t border-white/5 pt-1.5 relative z-10">
        <span>Files: routers/, schemas/, models/</span>
        <span>Migrations: Alembic autogenerate</span>
      </div>
    </div>
  );
}

// Sub-component for IoT System Block Diagram Visual
function IoTDiagramVisual() {
  return (
    <div className="w-full h-48 bg-bg-dark rounded-xl border border-white/5 relative p-4 flex flex-col justify-between overflow-hidden text-[10px] font-mono select-none">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(6,182,212,0.05),transparent_60%)]" />
      
      {/* Title */}
      <div className="flex items-center justify-between text-gray-500 border-b border-white/5 pb-1 relative z-10">
        <span className="flex items-center gap-1 font-bold text-accent-cyan"><Cpu size={10} /> iot_circuit_diagram.sch</span>
        <span className="text-[8px] bg-accent-cyan/15 px-1.5 py-0.5 rounded text-accent-cyan font-semibold">Embedded C / Arduino</span>
      </div>

      {/* Component Nodes */}
      <div className="relative h-28 my-auto z-10">
        {/* ESP32 Camera Node */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 p-2 rounded bg-accent-cyan/10 border border-accent-cyan/20 text-accent-cyan text-center w-28 shadow-md">
          <p className="font-bold">ESP32-CAM</p>
          <span className="text-[7px] text-gray-400">Main Controller / Camera</span>
        </div>

        {/* Arduino Controller */}
        <div className="absolute top-2 left-2 p-1.5 rounded bg-white/5 border border-white/10 text-gray-400 w-20 text-center">
          <p className="font-bold text-white">Arduino Uno</p>
          <span className="text-[7px]">Sensor Manager</span>
        </div>

        {/* GSM Module */}
        <div className="absolute top-2 right-2 p-1.5 rounded bg-accent-purple/10 border border-accent-purple/20 text-accent-purple w-20 text-center">
          <p className="font-bold">GSM SIM800L</p>
          <span className="text-[7px]">SMS Alerts</span>
        </div>

        {/* Sensors (PIR/Ultrasonic/LDR) */}
        <div className="absolute bottom-2 left-2 p-1.5 rounded bg-white/5 border border-white/10 text-gray-400 w-20 text-center">
          <p className="font-bold text-white">PIR & US</p>
          <span className="text-[7px]">Detect & Range</span>
        </div>

        {/* Indicator (LED / GSM Action) */}
        <div className="absolute bottom-2 right-2 p-1.5 rounded bg-white/5 border border-white/10 text-gray-400 w-20 text-center">
          <p className="font-bold text-white">RGB LED & LDR</p>
          <span className="text-[7px]">Light & Status</span>
        </div>

        {/* Connective lines */}
        <svg className="absolute inset-0 w-full h-full pointer-events-none opacity-20" xmlns="http://www.w3.org/2000/svg">
          <line x1="20%" y1="20%" x2="50%" y2="50%" stroke="white" strokeWidth="1" />
          <line x1="80%" y1="20%" x2="50%" y2="50%" stroke="white" strokeWidth="1" />
          <line x1="20%" y1="80%" x2="50%" y2="50%" stroke="white" strokeWidth="1" />
          <line x1="80%" y1="80%" x2="50%" y2="50%" stroke="white" strokeWidth="1" />
        </svg>
      </div>

      {/* Footer */}
      <div className="flex items-center justify-between text-[8px] text-gray-600 border-t border-white/5 pt-1.5 relative z-10">
        <span>Baud Rate: 115200 bps</span>
        <span>Alert Mode: Motion + Proximity</span>
      </div>
    </div>
  );
}

// Sub-component for DSA Roadmap Journey Timeline
function DSATimelineVisual() {
  return (
    <div className="w-full h-48 bg-bg-dark rounded-xl border border-white/5 relative p-4 flex flex-col justify-between overflow-hidden text-[10px] font-mono select-none">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(139,92,246,0.05),transparent_60%)]" />
      
      {/* Title */}
      <div className="flex items-center justify-between text-gray-500 border-b border-white/5 pb-1 relative z-10">
        <span className="flex items-center gap-1 font-bold text-accent-purple"><GitMerge size={10} /> dsa_learning_roadmap.git</span>
        <span className="text-[8px] bg-accent-purple/15 px-1.5 py-0.5 rounded text-accent-purple font-semibold">Active Practice</span>
      </div>

      {/* DSA Commit-like Graph */}
      <div className="flex flex-col gap-2 my-auto px-2 relative z-10">
        {/* Node 1 */}
        <div className="flex items-center gap-2">
          <div className="relative flex items-center justify-center">
            <div className="w-3.5 h-3.5 rounded-full bg-emerald-500/20 border border-emerald-500 flex items-center justify-center text-[7px] text-emerald-400 font-bold">✓</div>
            <div className="absolute top-3.5 w-0.5 h-3.5 bg-emerald-500" />
          </div>
          <div>
            <span className="text-gray-300 font-bold">Arrays, Sorting & Searching</span>
            <span className="text-[8px] text-gray-500 ml-1.5">Binary Search, Hashing</span>
          </div>
        </div>

        {/* Node 2 */}
        <div className="flex items-center gap-2">
          <div className="relative flex items-center justify-center">
            <div className="w-3.5 h-3.5 rounded-full bg-accent-blue/20 border border-accent-blue flex items-center justify-center text-[8px] text-accent-cyan font-bold">⚡</div>
            <div className="absolute top-3.5 w-0.5 h-3.5 bg-gray-700" />
          </div>
          <div>
            <span className="text-white font-bold">Two Sum / Duplicates / Element</span>
            <span className="text-[8px] text-accent-cyan ml-1.5">Solving / Improving</span>
          </div>
        </div>

        {/* Node 3 */}
        <div className="flex items-center gap-2">
          <div className="flex items-center justify-center">
            <div className="w-3.5 h-3.5 rounded-full bg-gray-800 border border-gray-700 flex items-center justify-center text-[7px] text-gray-500">•</div>
          </div>
          <div>
            <span className="text-gray-500 font-bold">Complexity Analysis</span>
            <span className="text-[8px] text-gray-600 ml-1.5">Time & Space Bounds</span>
          </div>
        </div>
      </div>

      {/* Footer */}
      <div className="flex items-center justify-between text-[8px] text-gray-600 border-t border-white/5 pt-1.5 relative z-10">
        <span>Commit message: chore: practice daily dsa</span>
        <span>Goal: Algorithmic Logic</span>
      </div>
    </div>
  );
}

export default function Projects() {
  return (
    <section id="projects" className="relative py-24 bg-bg-dark border-b border-white/5 overflow-hidden">
      {/* Background design effects */}
      <div className="absolute bottom-1/4 left-1/3 w-[500px] h-[500px] rounded-full bg-accent-blue/[0.02] blur-[150px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        
        {/* Section Header */}
        <div className="flex flex-col items-start mb-16">
          <div className="flex items-center gap-2 text-xs font-mono text-accent-cyan tracking-wider uppercase mb-1">
            <span>03 . Featured Builds</span>
          </div>
          <h2 className="font-heading text-3xl md:text-4xl font-bold text-white tracking-tight">
            Projects & Practical Work
          </h2>
          <div className="h-[2px] w-20 bg-gradient-to-r from-accent-blue to-accent-cyan mt-2" />
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => {
            const isFeatured = project.isFeatured;
            return (
              <motion.div
                key={project.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-50px' }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                whileHover={{ y: -6, transition: { duration: 0.2 } }}
                className={`relative group rounded-2xl glass-panel border border-white/5 overflow-hidden flex flex-col justify-between shadow-xl transition-all duration-300 ${
                  isFeatured 
                    ? 'border-accent-blue/20 hover:border-accent-blue/40 hover:glow-blue' 
                    : 'hover:border-white/10 hover:glow-cyan'
                }`}
              >
                {/* Accent Background Highlights */}
                <div className="absolute inset-0 bg-gradient-to-b from-white/[0.01] to-white/[0.03] pointer-events-none" />
                
                {/* Visual Area (Top) */}
                <div className="p-5 flex-grow space-y-4">
                  {/* Category Badge & Featured Tag */}
                  <div className="flex justify-between items-center">
                    <span className="text-[10px] font-mono text-accent-cyan tracking-wider uppercase bg-accent-cyan/5 px-2 py-1 rounded border border-accent-cyan/10">
                      {project.category}
                    </span>
                    {isFeatured && (
                      <span className="text-[9px] font-mono text-accent-blue tracking-wider uppercase bg-accent-blue/15 px-2.5 py-1 rounded-full border border-accent-blue/20 font-bold flex items-center gap-1 animate-pulse">
                        <span className="w-1 h-1 rounded-full bg-accent-blue" />
                        Featured Project
                      </span>
                    )}
                  </div>

                  {/* Title */}
                  <h3 className="font-heading text-xl font-bold text-white tracking-tight leading-tight group-hover:text-accent-cyan transition-colors duration-300">
                    {project.title}
                  </h3>

                  {/* Brief description */}
                  <p className="text-xs text-gray-400 font-sans leading-relaxed">
                    {project.description}
                  </p>

                  {/* Custom Graphic/Schematic instead of screenshot */}
                  <div className="pt-2 group-hover:scale-[1.01] transition-transform duration-300">
                    {project.type === 'backend' && <BackendArchitectureVisual />}
                    {project.type === 'iot' && <IoTDiagramVisual />}
                    {project.type === 'dsa' && <DSATimelineVisual />}
                  </div>

                  {/* Key Features List */}
                  <div className="space-y-2 pt-2 text-left">
                    <h4 className="text-[10px] font-mono text-gray-500 uppercase tracking-widest">Key Components / Features</h4>
                    <ul className="text-xs text-gray-400 space-y-1 pl-4 list-disc marker:text-accent-cyan leading-relaxed">
                      {project.features.slice(0, 3).map((feat, fIdx) => (
                        <li key={fIdx}>{feat}</li>
                      ))}
                      {project.features.length > 3 && (
                        <li className="list-none text-accent-blue font-mono text-[9px] font-bold mt-1 tracking-wider uppercase">
                          + {project.features.length - 3} more key features
                        </li>
                      )}
                    </ul>
                  </div>
                </div>

                {/* Tech Stack & CTA (Bottom) */}
                <div className="p-5 bg-surface-dark/40 border-t border-white/5 space-y-4">
                  {/* Tech stack badges */}
                  <div className="flex flex-wrap gap-1.5">
                    {project.technologies.map((tech, tIdx) => (
                      <span key={tIdx} className="text-[9px] font-mono text-gray-400 bg-white/[0.03] border border-white/5 px-2 py-0.5 rounded">
                        {tech}
                      </span>
                    ))}
                  </div>

                  {/* External links */}
                  <div className="flex gap-3">
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex-1 flex items-center justify-center gap-2 text-xs font-semibold py-2.5 glass-panel text-white hover:bg-white/5 rounded-lg border border-white/10 hover:border-white/20 transition-all cursor-pointer"
                    >
                      <svg className="w-3.5 h-3.5 text-gray-400 group-hover:text-white" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
                        <path d="M9 18c-4.51 2-5-2-7-2" />
                      </svg>
                      <span>Code Repository</span>
                    </a>
                    {project.demoUrl && (
                      <a
                        href={project.demoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center justify-center p-2.5 bg-gradient-to-r from-accent-blue to-accent-cyan text-white rounded-lg shadow-lg hover:shadow-accent-blue/15 hover:brightness-110 transition-all cursor-pointer"
                      >
                        <ExternalLink size={14} />
                      </a>
                    )}
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
