import React, { Suspense } from 'react';
import { Scroll } from '@react-three/drei';
import Experience3D from './components/Experience3D';
import Hero from './components/sections/Hero';
import Projects from './components/sections/Projects';
import Skills from './components/sections/Skills';
import Contact from './components/sections/Contact';
import ChatWidget from './components/ChatWidget';

// Loading screen
const Loader = () => {
    return (
        <div className="h-screen w-full flex items-center justify-center bg-background text-white font-display text-xl animate-pulse">
            Loading Experience...
        </div>
    )
}

const App: React.FC = () => {
  return (
    <>
      <Suspense fallback={<Loader />}>
        {/* The 3D Canvas handles the scroll via ScrollControls */}
        <Experience3D>
            {/* The HTML content is injected into the Scroll component from drei which maps it to the scroll bar */}
            <Scroll html style={{ width: '100%' }}>
                <main className="w-full text-white">
                    <Hero />
                    <Projects />
                    <Skills />
                    <Contact />
                </main>
            </Scroll>
        </Experience3D>
      </Suspense>

      {/* Floating UI elements that stay fixed regardless of scroll */}
      <nav className="fixed top-0 left-0 w-full z-40 px-6 py-6 flex justify-between items-center pointer-events-none mix-blend-difference text-white">
        <div className="font-display font-bold text-2xl tracking-tighter pointer-events-auto cursor-pointer">LUMINA.</div>
        <div className="hidden md:flex gap-8 text-sm font-medium pointer-events-auto">
            <button onClick={() => document.getElementById('work')?.scrollIntoView({ behavior: 'smooth' })} className="hover:text-primary transition-colors">WORK</button>
            <button onClick={() => document.getElementById('skills')?.scrollIntoView({ behavior: 'smooth' })} className="hover:text-primary transition-colors">SKILLS</button>
            <button onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })} className="hover:text-primary transition-colors">CONTACT</button>
        </div>
      </nav>

      <ChatWidget />
    </>
  );
};

export default App;
