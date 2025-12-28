import React from 'react';
import { PROJECTS } from '../../constants';
import { ExternalLink, Github } from 'lucide-react';
import { SectionId } from '../../types';

const Projects: React.FC = () => {
  return (
    <section id={SectionId.WORK} className="min-h-screen w-full py-20 px-6 md:px-20 max-w-7xl mx-auto flex flex-col justify-center">
        <div className="mb-16">
            <h2 className="text-4xl md:text-6xl font-bold font-display text-white mb-4">Selected Works</h2>
            <div className="h-1 w-20 bg-gradient-to-r from-primary to-secondary rounded-full" />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12">
            {PROJECTS.map((project, index) => (
                <div 
                    key={project.id}
                    className="group relative bg-surface/50 backdrop-blur-sm border border-white/5 rounded-3xl overflow-hidden hover:border-primary/50 transition-all duration-500 hover:-translate-y-2"
                >
                    {/* Image Container */}
                    <div className="aspect-video overflow-hidden">
                        <img 
                            src={project.image} 
                            alt={project.title} 
                            className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-700 ease-in-out"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-60 group-hover:opacity-40 transition-opacity" />
                    </div>

                    {/* Content */}
                    <div className="p-8 relative">
                        <h3 className="text-2xl font-bold font-display text-white mb-2 group-hover:text-primary transition-colors">{project.title}</h3>
                        <p className="text-gray-400 mb-6 line-clamp-2">{project.description}</p>
                        
                        <div className="flex flex-wrap gap-2 mb-6">
                            {project.tags.map(tag => (
                                <span key={tag} className="px-3 py-1 text-xs font-medium bg-white/5 text-white/70 rounded-full border border-white/5">
                                    {tag}
                                </span>
                            ))}
                        </div>

                        <div className="flex gap-4">
                            <button className="flex items-center gap-2 text-sm font-semibold text-white hover:text-secondary transition-colors">
                                Live Demo <ExternalLink className="w-4 h-4" />
                            </button>
                            <button className="flex items-center gap-2 text-sm font-semibold text-gray-400 hover:text-white transition-colors">
                                Source Code <Github className="w-4 h-4" />
                            </button>
                        </div>
                    </div>
                </div>
            ))}
        </div>
    </section>
  );
};

export default Projects;
