import React from 'react';
import { SectionId } from '../../types';
import { Mail, MapPin, Linkedin, Twitter, Github } from 'lucide-react';

const Contact: React.FC = () => {
  return (
    <section id={SectionId.CONTACT} className="min-h-[70vh] w-full py-20 px-6 md:px-20 max-w-7xl mx-auto flex flex-col justify-end">
      <div className="w-full bg-surface/50 backdrop-blur-lg rounded-[3rem] p-10 md:p-20 border border-white/5 relative overflow-hidden">
        
        {/* Background Glow */}
        <div className="absolute top-0 right-0 w-96 h-96 bg-primary/20 rounded-full blur-[100px] -translate-y-1/2 translate-x-1/2 pointer-events-none" />
        <div className="absolute bottom-0 left-0 w-64 h-64 bg-secondary/10 rounded-full blur-[80px] translate-y-1/2 -translate-x-1/2 pointer-events-none" />

        <div className="relative z-10 flex flex-col md:flex-row justify-between items-start md:items-center gap-10">
            <div>
                <h2 className="text-4xl md:text-7xl font-bold font-display text-white mb-6">Let's build the<br/>future together.</h2>
                <div className="flex flex-col gap-4 text-gray-400">
                    <div className="flex items-center gap-3">
                        <Mail className="w-5 h-5 text-accent" />
                        <a href="mailto:hello@lumina.dev" className="hover:text-white transition-colors">hello@lumina.dev</a>
                    </div>
                    <div className="flex items-center gap-3">
                        <MapPin className="w-5 h-5 text-secondary" />
                        <span>San Francisco, CA</span>
                    </div>
                </div>
            </div>

            <div className="flex gap-4">
                {[Github, Linkedin, Twitter].map((Icon, i) => (
                    <a 
                        key={i} 
                        href="#" 
                        className="w-14 h-14 flex items-center justify-center rounded-full bg-white/5 border border-white/10 hover:bg-white hover:text-black transition-all duration-300 group"
                    >
                        <Icon className="w-6 h-6" />
                    </a>
                ))}
            </div>
        </div>

        <div className="mt-20 pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center text-sm text-gray-600 gap-4">
            <p>&copy; {new Date().getFullYear()} Lumina Portfolio. All rights reserved.</p>
            <p>Designed with React, Three.js & Gemini</p>
        </div>
      </div>
    </section>
  );
};

export default Contact;
