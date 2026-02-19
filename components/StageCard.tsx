
import React from 'react';
import { LearningStage } from '../types';

interface StageCardProps {
  stage: LearningStage;
  index: number;
}

export const StageCard: React.FC<StageCardProps> = ({ stage, index }) => {
  return (
    <div className="relative pl-12 pb-12 group last:pb-0">
      {/* Connector Line */}
      <div className="absolute left-[19px] top-2 bottom-0 w-0.5 bg-zinc-800 group-last:bg-transparent"></div>
      
      {/* Node Bullet */}
      <div className="absolute left-0 top-0 w-10 h-10 rounded-full bg-zinc-900 border-2 border-blue-500 flex items-center justify-center font-bold text-blue-400 z-10">
        {index + 1}
      </div>

      <div className="glass p-6 rounded-2xl border border-zinc-800 hover:border-zinc-600 transition-all duration-300">
        <div className="flex flex-wrap items-start justify-between gap-4 mb-4">
          <div>
            <h3 className="text-xl font-bold text-white mb-1">{stage.title}</h3>
            <p className="text-zinc-400 text-sm leading-relaxed">{stage.description}</p>
          </div>
          <span className="px-3 py-1 rounded-full bg-blue-900/30 text-blue-400 text-xs font-medium border border-blue-800/50">
            ~{stage.estimatedWeeks} Weeks
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <h4 className="text-xs font-bold text-zinc-500 uppercase tracking-wider mb-3">Core Topics</h4>
            <div className="flex flex-wrap gap-2">
              {stage.topics.map((topic, idx) => (
                <span key={idx} className="px-2 py-1 rounded bg-zinc-800 text-zinc-300 text-xs border border-zinc-700">
                  {topic}
                </span>
              ))}
            </div>
          </div>

          <div>
            <h4 className="text-xs font-bold text-zinc-500 uppercase tracking-wider mb-3">Project Milestone</h4>
            <div className="p-3 rounded-lg bg-zinc-900/50 border border-zinc-800/50 text-sm text-zinc-300 italic">
              "{stage.projectIdea}"
            </div>
          </div>
        </div>

        {stage.resources.length > 0 && (
          <div className="mt-6 pt-6 border-t border-zinc-800">
            <h4 className="text-xs font-bold text-zinc-500 uppercase tracking-wider mb-3">Recommended Resources</h4>
            <div className="flex flex-wrap gap-4">
              {stage.resources.map((res, idx) => (
                <a 
                  key={idx} 
                  href={res.url} 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 text-xs text-blue-400 hover:text-blue-300 transition-colors"
                >
                  <ResourceIcon type={res.type} />
                  {res.name}
                </a>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

const ResourceIcon = ({ type }: { type: string }) => {
  switch (type) {
    case 'video':
      return <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24"><path d="M8 5v14l11-7z"/></svg>;
    case 'course':
      return <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path d="M12 14l9-5-9-5-9 5 9 5z"/><path d="M12 14l6.16-3.422a12.083 12.083 0 01.665 6.479A11.952 11.952 0 0012 20.055a11.952 11.952 0 00-6.824-2.998 12.078 12.078 0 01.665-6.479L12 14z"/></svg>;
    case 'repo':
      return <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24"><path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/></svg>;
    default:
      return <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path d="M10 19l-7-7m0 0l7-7m-7 7h18"/></svg>;
  }
};
