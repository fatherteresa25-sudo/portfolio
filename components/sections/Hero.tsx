import React, { useEffect, useRef } from 'react';
import { HERO_TITLE, HERO_SUBTITLE } from '../../constants';
import gsap from 'gsap';

const Hero: React.FC = () => {
  const titleRef = useRef<HTMLHeadingElement>(null);
  const subtitleRef = useRef<HTMLParagraphElement>(null);
  const btnRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const tl = gsap.timeline();
    tl.fromTo(titleRef.current, 
        { y: 50, opacity: 0 }, 
        { y: 0, opacity: 1, duration: 1, ease: "power3.out" }
    )
    .fromTo(subtitleRef.current,
        { y: 20, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.8, ease: "power3.out" },
        "-=0.5"
    )
    .fromTo(btnRef.current,
        { scale: 0.8, opacity: 0 },
        { scale: 1, opacity: 1, duration: 0.5, ease: "back.out(1.7)" },
        "-=0.3"
    );
  }, []);

  return (
    <section className="h-screen w-full flex flex-col justify-center px-6 md:px-20 max-w-7xl mx-auto pointer-events-none">
      <div className="max-w-3xl pointer-events-auto">
        <h1 ref={titleRef} className="text-5xl md:text-8xl font-bold font-display leading-tight bg-clip-text text-transparent bg-gradient-to-r from-white via-white to-white/50 mb-6 drop-shadow-2xl">
          {HERO_TITLE}
        </h1>
        <p ref={subtitleRef} className="text-lg md:text-xl text-gray-400 mb-8 max-w-xl leading-relaxed">
          {HERO_SUBTITLE}
        </p>
        <button 
            ref={btnRef}
            onClick={() => document.getElementById('work')?.scrollIntoView({ behavior: 'smooth' })}
            className="group relative px-8 py-4 bg-white text-black rounded-full font-bold text-lg overflow-hidden transition-all hover:scale-105 active:scale-95"
        >
          <span className="relative z-10 group-hover:text-white transition-colors">View My Work</span>
          <div className="absolute inset-0 bg-primary transform scale-x-0 group-hover:scale-x-100 transition-transform origin-left duration-300 ease-out" />
        </button>
      </div>
    </section>
  );
};

export default Hero;
