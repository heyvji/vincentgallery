import React from 'react';
import { 
  GraduationCap, 
  Award, 
  Calendar, 
  Sparkles, 
  Users, 
  Presentation, 
  Compass, 
  Globe 
} from 'lucide-react';
import { profileData } from '../data/profileData';

export default function Education() {
  const { education, extracurriculars } = profileData;

  const extraIcons = [Presentation, Users, Globe];

  return (
    <section id="education" className="py-24 relative">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-16 space-y-3">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold uppercase tracking-wider bg-lemon-100 dark:bg-medici-800/80 text-brand-700 dark:text-lemon-200 border border-lemon-300/70 dark:border-lemon-300/25">
            <Sparkles className="w-3.5 h-3.5 text-brand-500" />
            <span>Academic & Community</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-medici-950 dark:text-isabella-100 tracking-tight">
            Education & Leadership
          </h2>
          <p className="text-medici-700/80 dark:text-isabella-300/80 text-base sm:text-lg">
            Rigorous mathematical foundation complemented by community contribution and industry engagement.
          </p>
        </div>

        {/* Two Columns: Education (Left) & Extracurriculars (Right) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          
          {/* Education Degrees */}
          <div className="lg:col-span-6 space-y-6">
            <div className="flex items-center gap-2.5 text-xl font-bold text-medici-950 dark:text-isabella-100 pb-2 border-b border-isabella-300 dark:border-medici-700">
              <GraduationCap className="w-6 h-6 text-brand-500" />
              <h3>Formal Education</h3>
            </div>

            <div className="space-y-6">
              {education.map((edu, idx) => (
                <div 
                  key={idx}
                  className="glass-card p-6 rounded-2xl border border-isabella-300/80 dark:border-medici-700/80 space-y-3 relative overflow-hidden"
                >
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <h4 className="text-lg font-bold text-medici-950 dark:text-isabella-100">
                        {edu.degree}
                      </h4>
                      <p className="text-brand-600 dark:text-lemon-300 font-medium text-sm">
                        {edu.institution}
                      </p>
                    </div>
                    <span className="text-xs font-mono font-semibold px-2.5 py-1 rounded-full bg-lemon-100 dark:bg-medici-900 text-medici-800 dark:text-lemon-200 border border-lemon-300/70 dark:border-lemon-300/25">
                      {edu.cgpa}
                    </span>
                  </div>

                  <div className="flex items-center gap-1.5 text-xs font-mono text-medici-600 dark:text-isabella-300/75">
                    <Calendar className="w-3.5 h-3.5 text-brand-500" />
                    <span>{edu.period}</span>
                  </div>

                  <p className="text-sm text-medici-800/90 dark:text-isabella-200 leading-relaxed pt-1">
                    {edu.details}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Extracurriculars & Summits */}
          <div className="lg:col-span-6 space-y-6">
            <div className="flex items-center gap-2.5 text-xl font-bold text-medici-950 dark:text-isabella-100 pb-2 border-b border-isabella-300 dark:border-medici-700">
              <Award className="w-6 h-6 text-brand-500 dark:text-lemon-300" />
              <h3>Community & Summits</h3>
            </div>

            <div className="space-y-4">
              {extracurriculars.map((activity, idx) => {
                const Icon = extraIcons[idx % extraIcons.length];
                return (
                  <div 
                    key={idx}
                    className="glass-card p-5 rounded-2xl border border-isabella-300/80 dark:border-medici-700/80 flex items-start gap-4"
                  >
                    <div className="w-10 h-10 rounded-xl bg-lemon-100 dark:bg-medici-900 border border-lemon-300/70 dark:border-lemon-300/25 flex items-center justify-center text-brand-600 dark:text-lemon-300 shrink-0">
                      <Icon className="w-5 h-5" />
                    </div>
                    <div className="space-y-1">
                      <div className="text-xs font-semibold uppercase tracking-wider text-brand-600 dark:text-lemon-300">
                        {activity.role}
                      </div>
                      <h4 className="text-base font-bold text-medici-950 dark:text-isabella-100">
                        {activity.organization}
                      </h4>
                      <p className="text-sm text-medici-700/85 dark:text-isabella-300/80 leading-relaxed">
                        {activity.description}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
