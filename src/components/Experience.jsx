import React from 'react';
import { 
  Briefcase, 
  Calendar, 
  MapPin, 
  CheckCircle2, 
  Sparkles, 
  ChevronRight,
  Building2
} from 'lucide-react';
import { profileData } from '../data/profileData';

export default function Experience() {
  const { experience } = profileData;

  return (
    <section id="experience" className="py-24 relative">
      <div className="max-w-5xl mx-auto px-4 sm:px-6">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-16 space-y-3">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold uppercase tracking-wider bg-lemon-100 dark:bg-medici-800/80 text-brand-700 dark:text-lemon-200 border border-lemon-300/70 dark:border-lemon-300/25">
            <Sparkles className="w-3.5 h-3.5 text-brand-500" />
            <span>Career Journey</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-medici-950 dark:text-isabella-100 tracking-tight">
            Work Experience
          </h2>
          <p className="text-medici-700/80 dark:text-isabella-300/80 text-base sm:text-lg">
            Hands-on track record delivering ML models and full-stack solutions in high-paced internship roles.
          </p>
        </div>

        {/* Experience Timeline */}
        <div className="relative border-l-2 border-brand-500/35 dark:border-brand-400/25 ml-4 sm:ml-32 space-y-12">
          {experience.map((job, idx) => (
            <div key={idx} className="relative pl-6 sm:pl-10 group">
              
              {/* Timeline Marker Dot */}
              <div className="absolute -left-[9px] top-1.5 w-4 h-4 rounded-full bg-brand-500 ring-4 ring-isabella-100 dark:ring-medici-950 group-hover:scale-125 transition-transform duration-200"></div>

              {/* Date badge on left for desktop */}
              <div className="sm:absolute sm:-left-36 sm:top-1 text-xs font-mono text-medici-600 dark:text-isabella-300/80 sm:w-28 sm:text-right mb-2 sm:mb-0 flex items-center sm:justify-end gap-1">
                <Calendar className="w-3.5 h-3.5 text-brand-500 inline" />
                <span>{job.period}</span>
              </div>

              {/* Job Card */}
              <div className="glass-card p-6 sm:p-8 rounded-2xl border border-isabella-300/80 dark:border-medici-700/80 space-y-4">
                
                {/* Header */}
                <div className="flex flex-wrap items-start justify-between gap-2 border-b border-isabella-300/60 dark:border-medici-700/70 pb-4">
                  <div>
                    <div className="flex items-center gap-2 text-xl font-bold text-medici-950 dark:text-isabella-100">
                      <Building2 className="w-5 h-5 text-brand-500" />
                      <span>{job.company}</span>
                    </div>
                    <p className="text-brand-600 dark:text-lemon-300 font-semibold text-base mt-0.5">
                      {job.role}
                    </p>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-medium px-2.5 py-1 rounded-full bg-lemon-100 dark:bg-medici-900 text-medici-800 dark:text-lemon-200 border border-lemon-300/70 dark:border-lemon-300/25">
                      {job.type}
                    </span>
                  </div>
                </div>

                {/* Highlight banner */}
                <div className="bg-lemon-100/80 dark:bg-medici-900/70 border border-lemon-300/80 dark:border-brand-500/30 rounded-xl p-3 text-xs sm:text-sm text-medici-900 dark:text-lemon-200 font-medium flex items-center gap-2">
                  <Sparkles className="w-4 h-4 text-brand-500 shrink-0" />
                  <span>{job.highlight}</span>
                </div>

                {/* Description Bullets */}
                <ul className="space-y-2.5 text-sm sm:text-base text-medici-800/90 dark:text-isabella-200">
                  {job.description.map((point, pIdx) => (
                    <li key={pIdx} className="flex items-start gap-2.5 leading-relaxed">
                      <ChevronRight className="w-4 h-4 text-brand-500 shrink-0 mt-1" />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>

                {/* Tech Pills */}
                <div className="pt-2 flex flex-wrap gap-1.5">
                  {job.technologies.map((tech, tIdx) => (
                    <span
                      key={tIdx}
                      className="text-xs font-mono font-medium px-2.5 py-1 rounded-md bg-isabella-200/80 dark:bg-medici-900 text-medici-800 dark:text-isabella-200 border border-isabella-300 dark:border-medici-700/70"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
