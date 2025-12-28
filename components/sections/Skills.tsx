import React from 'react';
import { SKILLS } from '../../constants';
import { SectionId } from '../../types';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Cell } from 'recharts';

const Skills: React.FC = () => {
  return (
    <section id={SectionId.SKILLS} className="min-h-screen w-full py-20 px-6 md:px-20 max-w-7xl mx-auto flex flex-col justify-center">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
        
        {/* Text Side */}
        <div>
            <h2 className="text-4xl md:text-6xl font-bold font-display text-white mb-6">Technical Arsenal</h2>
            <p className="text-lg text-gray-400 mb-8 leading-relaxed">
                I combine artistic direction with technical engineering to build scalable, performant, and beautiful applications. My stack is modern, type-safe, and AI-enhanced.
            </p>
            
            <div className="grid grid-cols-2 gap-6">
                <div className="p-6 bg-white/5 rounded-2xl border border-white/5 hover:border-primary/30 transition-colors">
                    <h3 className="text-2xl font-bold text-secondary mb-2">5+</h3>
                    <p className="text-sm text-gray-400">Years Experience</p>
                </div>
                <div className="p-6 bg-white/5 rounded-2xl border border-white/5 hover:border-primary/30 transition-colors">
                    <h3 className="text-2xl font-bold text-accent mb-2">50+</h3>
                    <p className="text-sm text-gray-400">Projects Shipped</p>
                </div>
            </div>
        </div>

        {/* Chart Side */}
        <div className="h-[400px] w-full bg-surface/30 backdrop-blur-md rounded-3xl border border-white/5 p-6 shadow-2xl">
            <ResponsiveContainer width="100%" height="100%">
                <BarChart data={SKILLS} layout="vertical" margin={{ top: 5, right: 30, left: 20, bottom: 5 }}>
                    <XAxis type="number" hide domain={[0, 100]} />
                    <YAxis 
                        dataKey="name" 
                        type="category" 
                        width={100} 
                        tick={{ fill: '#9ca3af', fontSize: 12 }} 
                        axisLine={false}
                        tickLine={false}
                    />
                    <Tooltip 
                        cursor={{ fill: 'rgba(255,255,255,0.05)' }}
                        contentStyle={{ backgroundColor: '#121212', borderColor: '#333', borderRadius: '8px', color: '#fff' }}
                    />
                    <Bar dataKey="level" radius={[0, 4, 4, 0]} barSize={20}>
                        {SKILLS.map((entry, index) => (
                            <Cell key={`cell-${index}`} fill={index % 2 === 0 ? '#6d28d9' : '#0ea5e9'} />
                        ))}
                    </Bar>
                </BarChart>
            </ResponsiveContainer>
        </div>
      </div>
    </section>
  );
};

export default Skills;
