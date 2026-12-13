import React, { useState } from 'react';
import { 
  FolderGit2, 
  ExternalLink, 
  Sparkles, 
  Layers, 
  TrendingUp, 
  CheckCircle, 
  BarChart3, 
  Globe, 
  Code2
} from 'lucide-react';
import { FaGithub, FaLinkedin } from 'react-icons/fa';
import { profileData } from '../data/profileData';

export default function Projects() {
  const { projects } = profileData;
  const [filter, setFilter] = useState('All');

  const filteredProjects = filter === 'All' 
    ? projects 
    : projects.filter(p => p.category.toLowerCase().includes(filter.toLowerCase()));

  return (
    <section id="projects" className="py-24 bg-gray-50/50 dark:bg-gray-900/30 relative">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-16 space-y-3">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold uppercase tracking-wider bg-brand-50 dark:bg-brand-950/60 text-brand-600 dark:text-brand-400 border border-brand-200 dark:border-brand-800">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Featured Portfolio</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-gray-900 dark:text-white tracking-tight">
            Key Engineering Projects
          </h2>
          <p className="text-gray-600 dark:text-gray-400 text-base sm:text-lg">
            Real-world systems engineered from concept, data modeling, to web deployment.
          </p>
        </div>

        {/* Filter Buttons */}
        <div className="flex justify-center gap-2 mb-12">
          {['All', 'Machine Learning', 'Full-Stack'].map((item) => (
            <button
              key={item}
              onClick={() => setFilter(item)}
              className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-medium transition-all ${
                filter === item
                  ? 'bg-brand-600 text-white shadow-md shadow-brand-600/25'
                  : 'glass-card text-gray-600 dark:text-gray-300 hover:text-brand-600 dark:hover:text-brand-400 hover:bg-gray-100 dark:hover:bg-gray-800'
              }`}
            >
              {item}
            </button>
          ))}
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {filteredProjects.map((project) => (
            <div
              key={project.id}
              className="glass-card rounded-2xl overflow-hidden border border-gray-200/80 dark:border-gray-800 flex flex-col justify-between group"
            >
              <div className="p-6 sm:p-8 space-y-5">
                
                {/* Top Badge & Category */}
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-semibold uppercase tracking-wider text-brand-600 dark:text-brand-400">
                    {project.category}
                  </span>
                  <span className="text-xs font-medium px-3 py-1 rounded-full bg-brand-50 dark:bg-brand-950/70 text-brand-700 dark:text-brand-300 border border-brand-200 dark:border-brand-800 flex items-center gap-1.5">
                    <TrendingUp className="w-3.5 h-3.5 text-brand-500" />
                    <span>{project.metrics}</span>
                  </span>
                </div>

                {/* Title & Subtitle */}
                <div>
                  <h3 className="text-xl sm:text-2xl font-bold text-gray-900 dark:text-white group-hover:text-brand-600 dark:group-hover:text-brand-400 transition-colors">
                    {project.title}
                  </h3>
                  <p className="text-sm font-medium text-gray-500 dark:text-gray-400 mt-1">
                    {project.subtitle}
                  </p>
                </div>

                {/* Project Summary */}
                <p className="text-sm sm:text-base text-gray-600 dark:text-gray-300 leading-relaxed">
                  {project.description}
                </p>

                {/* Bullets */}
                <div className="space-y-2 pt-1 border-t border-gray-100 dark:border-gray-800/80">
                  <div className="text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wider pt-2">
                    Key Technical Highlights:
                  </div>
                  <ul className="space-y-2 text-xs sm:text-sm text-gray-600 dark:text-gray-300">
                    {project.bullets.map((bullet, bIdx) => (
                      <li key={bIdx} className="flex items-start gap-2">
                        <CheckCircle className="w-4 h-4 text-brand-500 shrink-0 mt-0.5" />
                        <span className="leading-relaxed">{bullet}</span>
                      </li>
                    ))}
                  </ul>
                </div>

              </div>

              {/* Card Footer: Tech Stack & Actions */}
              <div className="p-6 sm:p-8 pt-0 mt-auto space-y-4">
                {/* Tech Pills */}
                <div className="flex flex-wrap gap-1.5">
                  {project.technologies.map((tech, tIdx) => (
                    <span
                      key={tIdx}
                      className="text-xs font-mono px-2.5 py-1 rounded-md bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300 border border-gray-200 dark:border-gray-700/60"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                {/* Links */}
                <div className="flex items-center gap-3 pt-2 border-t border-gray-100 dark:border-gray-800">
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 px-4 py-2 text-xs sm:text-sm font-medium text-white bg-gray-900 hover:bg-gray-800 dark:bg-brand-600 dark:hover:bg-brand-500 rounded-xl shadow-sm transition-all hover:scale-[1.02]"
                  >
                    <FaGithub className="w-4 h-4" />
                    <span>View GitHub Repo</span>
                  </a>
                  <a
                    href={profileData.personal.github}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 px-3 py-2 text-xs sm:text-sm font-medium text-gray-600 dark:text-gray-300 hover:text-brand-500 transition-colors"
                  >
                    <span>More Code</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                </div>
              </div>

            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
