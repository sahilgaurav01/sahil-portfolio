import Navbar from './components/Navbar';
import Hero from './components/Hero';
import QuickStats from './components/QuickStats';
import About from './components/About';
import Skills from './components/Skills';
import Projects from './components/Projects';
import Experience from './components/Experience';
import Certifications from './components/Certifications';
import Education from './components/Education';
import Roadmap from './components/Roadmap';
import Contact from './components/Contact';
import Footer from './components/Footer';

export default function App() {
  return (
    <div className="bg-bg-dark text-gray-300 font-sans antialiased min-h-screen selection:bg-accent-cyan/30 selection:text-white overflow-x-hidden">
      {/* Top Navbar */}
      <Navbar />

      {/* Hero Section */}
      <Hero />

      {/* Quick Statistics Strip */}
      <QuickStats />

      {/* Main Content Sections */}
      <main className="relative">
        {/* About Section */}
        <About />

        {/* Technical Skills Category Cards */}
        <Skills />

        {/* Premium Projects Grid & Roadmap */}
        <Projects />

        {/* Experience / Activities */}
        <Experience />

        {/* Learning Paths & Certifications */}
        <Certifications />

        {/* Education Timeline */}
        <Education />

        {/* Currently Learning / Growing Roadmap */}
        <Roadmap />

        {/* Premium Contact Forms & Details */}
        <Contact />
      </main>

      {/* Page Footer */}
      <Footer />
    </div>
  );
}
