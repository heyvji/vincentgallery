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
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold uppercase tracking-wider bg-brand-50 dark:bg-brand-950/60 text-brand-600 dark:text-brand-400 border border-brand-200 dark:border-brand-800">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Academic & Community</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-gray-900 dark:text-white tracking-tight">
            Education & Leadership
          </h2>
          <p className="text-gray-600 dark:text-gray-400 text-base sm:text-lg">
            Rigorous mathematical foundation complemented by community contribution and industry engagement.
          </p>
        </div>

        {/* Two Columns: Education (Left) & Extracurriculars (Right) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          
          {/* Education Degrees */}
          <div className="lg:col-span-6 space-y-6">
            <div className="flex items-center gap-2.5 text-xl font-bold text-gray-900 dark:text-white pb-2 border-b border-gray-200 dark:border-gray-800">
              <GraduationCap className="w-6 h-6 text-brand-500" />
              <h3>Formal Education</h3>
            </div>

            <div className="space-y-6">
              {education.map((edu, idx) => (
                <div 
                  key={idx}
                  className="glass-card p-6 rounded-2xl border border-gray-200/80 dark:border-gray-800 space-y-3 relative overflow-hidden"
                >
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <h4 className="text-lg font-bold text-gray-900 dark:text-white">
                        {edu.degree}
                      </h4>
                      <p className="text-brand-600 dark:text-brand-400 font-medium text-sm">
                        {edu.institution}
                      </p>
                    </div>
                    <span className="text-xs font-mono font-semibold px-2.5 py-1 rounded-full bg-brand-50 dark:bg-brand-950/70 text-brand-700 dark:text-brand-300 border border-brand-200 dark:border-brand-800">
                      {edu.cgpa}
                    </span>
                  </div>

                  <div className="flex items-center gap-1.5 text-xs font-mono text-gray-500 dark:text-gray-400">
                    <Calendar className="w-3.5 h-3.5 text-brand-500" />
                    <span>{edu.period}</span>
                  </div>

                  <p className="text-sm text-gray-600 dark:text-gray-300 leading-relaxed pt-1">
                    {edu.details}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Extracurriculars & Summits */}
          <div className="lg:col-span-6 space-y-6">
            <div className="flex items-center gap-2.5 text-xl font-bold text-gray-900 dark:text-white pb-2 border-b border-gray-200 dark:border-gray-800">
              <Award className="w-6 h-6 text-teal-500" />
              <h3>Community & Summits</h3>
            </div>

            <div className="space-y-4">
              {extracurriculars.map((activity, idx) => {
                const Icon = extraIcons[idx % extraIcons.length];
                return (
                  <div 
                    key={idx}
                    className="glass-card p-5 rounded-2xl border border-gray-200/80 dark:border-gray-800 flex items-start gap-4"
                  >
                    <div className="w-10 h-10 rounded-xl bg-teal-50 dark:bg-teal-950/50 border border-teal-200 dark:border-teal-800 flex items-center justify-center text-teal-600 dark:text-teal-400 shrink-0">
                      <Icon className="w-5 h-5" />
                    </div>
                    <div className="space-y-1">
                      <div className="text-xs font-semibold uppercase tracking-wider text-teal-600 dark:text-teal-400">
                        {activity.role}
                      </div>
                      <h4 className="text-base font-bold text-gray-900 dark:text-white">
                        {activity.organization}
                      </h4>
                      <p className="text-sm text-gray-600 dark:text-gray-400 leading-relaxed">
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
