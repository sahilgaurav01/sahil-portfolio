import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Mail, Send, CheckCircle2, ShieldAlert } from 'lucide-react';
import { personalInfo } from '../data/portfolioData';

export default function Contact() {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [errors, setErrors] = useState({ name: '', email: '', message: '' });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitSuccess, setSubmitSuccess] = useState(false);

  const validate = () => {
    let isValid = true;
    const newErrors = { name: '', email: '', message: '' };

    if (!formData.name.trim()) {
      newErrors.name = 'Name is required';
      isValid = false;
    }

    if (!formData.email.trim()) {
      newErrors.email = 'Email is required';
      isValid = false;
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = 'Please enter a valid email address';
      isValid = false;
    }

    if (!formData.message.trim()) {
      newErrors.message = 'Message is required';
      isValid = false;
    }

    setErrors(newErrors);
    return isValid;
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name as keyof typeof errors]) {
      setErrors((prev) => ({ ...prev, [name]: '' }));
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    setIsSubmitting(true);

    // Mock API request delay
    setTimeout(() => {
      setIsSubmitting(false);
      setSubmitSuccess(true);
    }, 1200);
  };

  // Generate prefilled mailto link for client backup
  const mailtoLink = `mailto:${personalInfo.email}?subject=Collaboration%20Inquiry%20from%20${encodeURIComponent(formData.name)}&body=Hi%20Sahil,%0A%0A${encodeURIComponent(formData.message)}%0A%0ABest%20regards,%0A${encodeURIComponent(formData.name)}%0A${encodeURIComponent(formData.email)}`;

  return (
    <section id="contact" className="relative py-24 bg-bg-dark overflow-hidden">
      {/* Background neon elements */}
      <div className="absolute bottom-0 right-0 w-96 h-96 rounded-full bg-accent-blue/5 blur-[120px] pointer-events-none" />
      <div className="absolute top-1/3 left-10 w-72 h-72 rounded-full bg-accent-cyan/5 blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        
        {/* Section Header */}
        <div className="flex flex-col items-start mb-16">
          <div className="flex items-center gap-2 text-xs font-mono text-accent-cyan tracking-wider uppercase mb-1">
            <span>08 . Connect</span>
          </div>
          <h2 className="font-heading text-3xl md:text-4xl font-bold text-white tracking-tight">
            Let's Build Something Together
          </h2>
          <div className="h-[2px] w-20 bg-gradient-to-r from-accent-blue to-accent-cyan mt-2" />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 max-w-5xl mx-auto">
          {/* Left Column: Direct info and channels */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-5 text-left space-y-6 flex flex-col justify-between"
          >
            <div className="space-y-4">
              <h3 className="font-heading text-xl md:text-2xl font-bold text-white tracking-tight">
                Have a project, opportunity, or idea?
              </h3>
              <p className="text-sm md:text-base text-gray-400 font-sans leading-relaxed">
                I'm always interested in learning, building, collaborating, and connecting with people working on interesting technology. Reach out through the channels or drop a mail.
              </p>
            </div>

            {/* Visual Contact cards */}
            <div className="space-y-3 pt-4">
              {/* Email Card */}
              <a
                href={`mailto:${personalInfo.email}`}
                className="flex items-center gap-4 p-4 rounded-xl glass-panel border border-white/5 hover:border-accent-blue/20 hover:bg-white/5 transition-all duration-300 group cursor-pointer"
              >
                <div className="p-2.5 rounded-lg bg-accent-blue/10 text-accent-blue group-hover:bg-accent-blue group-hover:text-white transition-colors duration-300">
                  <Mail size={18} />
                </div>
                <div>
                  <p className="text-[10px] font-mono text-gray-500 uppercase tracking-wider leading-none mb-1">Email Me Directly</p>
                  <p className="text-xs font-semibold text-white font-sans tracking-wide leading-none">
                    {personalInfo.email}
                  </p>
                </div>
              </a>

              {/* LinkedIn Card */}
              <a
                href={personalInfo.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-4 p-4 rounded-xl glass-panel border border-white/5 hover:border-accent-cyan/20 hover:bg-white/5 transition-all duration-300 group cursor-pointer"
              >
                <div className="p-2.5 rounded-lg bg-accent-cyan/10 text-accent-cyan group-hover:bg-accent-cyan group-hover:text-white transition-colors duration-300">
                  <svg className="w-[18px] h-[18px]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
                    <rect x="2" y="9" width="4" height="12" />
                    <circle cx="4" cy="4" r="2" />
                  </svg>
                </div>
                <div>
                  <p className="text-[10px] font-mono text-gray-500 uppercase tracking-wider leading-none mb-1">LinkedIn Profile</p>
                  <p className="text-xs font-semibold text-white font-sans tracking-wide leading-none">
                    Connect professionally
                  </p>
                </div>
              </a>

              {/* GitHub Card */}
              <a
                href={personalInfo.github}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-4 p-4 rounded-xl glass-panel border border-white/5 hover:border-accent-purple/20 hover:bg-white/5 transition-all duration-300 group cursor-pointer"
              >
                <div className="p-2.5 rounded-lg bg-accent-purple/10 text-accent-purple group-hover:bg-accent-purple group-hover:text-white transition-colors duration-300">
                  <svg className="w-[18px] h-[18px]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
                    <path d="M9 18c-4.51 2-5-2-7-2" />
                  </svg>
                </div>
                <div>
                  <p className="text-[10px] font-mono text-gray-500 uppercase tracking-wider leading-none mb-1">GitHub Account</p>
                  <p className="text-xs font-semibold text-white font-sans tracking-wide leading-none">
                    Explore my projects
                  </p>
                </div>
              </a>
            </div>

            <div className="text-[10px] font-mono text-gray-600">
              Response average: Within 24-48 hours.
            </div>
          </motion.div>

          {/* Right Column: Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-7"
          >
            <div className="glass-panel p-6 md:p-8 rounded-2xl border border-white/10 shadow-2xl relative">
              <div className="absolute inset-0 bg-gradient-to-tr from-white/[0.005] to-white/[0.02] pointer-events-none rounded-2xl" />

              {submitSuccess ? (
                /* Success View */
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="py-12 space-y-6 text-center"
                >
                  <div className="inline-flex items-center justify-center p-4 bg-emerald-500/10 text-emerald-400 rounded-full border border-emerald-500/20 mb-2">
                    <CheckCircle2 size={40} className="animate-bounce" />
                  </div>
                  <h4 className="font-heading text-xl font-bold text-white tracking-tight">
                    Thank You, {formData.name}!
                  </h4>
                  <p className="text-xs md:text-sm text-gray-400 max-w-sm mx-auto font-sans leading-relaxed">
                    Your details were filled correctly. Since this website runs serverless, click the button below to launch your email client and send it directly!
                  </p>
                  
                  <div className="pt-4">
                    <a
                      href={mailtoLink}
                      className="inline-flex items-center justify-center gap-2 font-semibold px-6 py-3 bg-gradient-to-r from-accent-blue to-accent-cyan text-white rounded-xl shadow-lg hover:shadow-accent-blue/15 hover:brightness-110 transition-all cursor-pointer font-sans"
                    >
                      <Mail size={16} />
                      <span>Send Direct Email</span>
                    </a>
                  </div>

                  <button
                    onClick={() => {
                      setSubmitSuccess(false);
                      setFormData({ name: '', email: '', message: '' });
                    }}
                    className="text-[10px] font-mono text-accent-cyan hover:underline cursor-pointer block mx-auto pt-4"
                  >
                    ← Fill out another message
                  </button>
                </motion.div>
              ) : (
                /* Form View */
                <form onSubmit={handleSubmit} className="space-y-4 text-left">
                  {/* Name field */}
                  <div className="space-y-1.5">
                    <label htmlFor="name" className="text-[10px] font-mono text-gray-400 uppercase tracking-widest block">
                      Your Name
                    </label>
                    <input
                      type="text"
                      id="name"
                      name="name"
                      value={formData.name}
                      onChange={handleInputChange}
                      placeholder="Jane Doe"
                      className={`w-full px-4 py-3 rounded-xl bg-bg-dark/50 border text-sm text-white placeholder-gray-600 focus:outline-none focus:border-accent-cyan focus:ring-1 focus:ring-accent-cyan/10 transition-colors ${
                        errors.name ? 'border-red-500/50' : 'border-white/10'
                      }`}
                    />
                    {errors.name && <p className="text-[10px] text-red-500 font-mono">{errors.name}</p>}
                  </div>

                  {/* Email field */}
                  <div className="space-y-1.5">
                    <label htmlFor="email" className="text-[10px] font-mono text-gray-400 uppercase tracking-widest block">
                      Email Address
                    </label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      value={formData.email}
                      onChange={handleInputChange}
                      placeholder="jane@example.com"
                      className={`w-full px-4 py-3 rounded-xl bg-bg-dark/50 border text-sm text-white placeholder-gray-600 focus:outline-none focus:border-accent-cyan focus:ring-1 focus:ring-accent-cyan/10 transition-colors ${
                        errors.email ? 'border-red-500/50' : 'border-white/10'
                      }`}
                    />
                    {errors.email && <p className="text-[10px] text-red-500 font-mono">{errors.email}</p>}
                  </div>

                  {/* Message field */}
                  <div className="space-y-1.5">
                    <label htmlFor="message" className="text-[10px] font-mono text-gray-400 uppercase tracking-widest block">
                      Your Message
                    </label>
                    <textarea
                      id="message"
                      name="message"
                      rows={4}
                      value={formData.message}
                      onChange={handleInputChange}
                      placeholder="Hi Sahil, let's connect on a project opportunity..."
                      className={`w-full px-4 py-3 rounded-xl bg-bg-dark/50 border text-sm text-white placeholder-gray-600 focus:outline-none focus:border-accent-cyan focus:ring-1 focus:ring-accent-cyan/10 transition-colors resize-none ${
                        errors.message ? 'border-red-500/50' : 'border-white/10'
                      }`}
                    />
                    {errors.message && <p className="text-[10px] text-red-500 font-mono">{errors.message}</p>}
                  </div>

                  {/* Client notice warning */}
                  <div className="flex items-start gap-2.5 p-3 rounded bg-white/[0.02] border border-white/5 text-[10px] font-mono text-gray-500 leading-normal">
                    <ShieldAlert size={14} className="text-gray-600 flex-shrink-0 mt-0.5" />
                    <span>
                      Notice: Form verification runs locally. Opening an prefilled client mail is supported on success.
                    </span>
                  </div>

                  {/* Submit button */}
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full flex items-center justify-center gap-2 font-semibold px-6 py-3.5 bg-gradient-to-r from-accent-blue to-accent-cyan text-white rounded-xl shadow-lg hover:shadow-accent-blue/15 hover:brightness-110 disabled:brightness-75 transition-all cursor-pointer font-sans"
                  >
                    {isSubmitting ? (
                      <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                    ) : (
                      <>
                        <Send size={16} />
                        <span>Send Message</span>
                      </>
                    )}
                  </button>
                </form>
              )}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
