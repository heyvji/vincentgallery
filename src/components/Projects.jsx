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
    <section id="projects" className="py-24 bg-isabella-200/60 dark:bg-medici-900/50 relative">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-16 space-y-3">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold uppercase tracking-wider bg-lemon-100 dark:bg-medici-800/80 text-brand-700 dark:text-lemon-200 border border-lemon-300/70 dark:border-lemon-300/25">
            <Sparkles className="w-3.5 h-3.5 text-brand-500" />
            <span>Featured Portfolio</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-medici-950 dark:text-isabella-100 tracking-tight">
            Key Engineering Projects
          </h2>
          <p className="text-medici-700/80 dark:text-isabella-300/80 text-base sm:text-lg">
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
                  : 'glass-card text-medici-700 dark:text-isabella-200 hover:text-brand-600 dark:hover:text-lemon-300 hover:bg-lemon-50 dark:hover:bg-medici-800'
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
              className="glass-card rounded-2xl overflow-hidden border border-isabella-300/80 dark:border-medici-700/80 flex flex-col justify-between group"
            >
              <div className="p-6 sm:p-8 space-y-5">
                
                {/* Top Badge & Category */}
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-semibold uppercase tracking-wider text-brand-600 dark:text-lemon-300">
                    {project.category}
                  </span>
                  <span className="text-xs font-medium px-3 py-1 rounded-full bg-lemon-100 dark:bg-medici-900 text-medici-800 dark:text-lemon-200 border border-lemon-300/70 dark:border-lemon-300/25 flex items-center gap-1.5">
                    <TrendingUp className="w-3.5 h-3.5 text-brand-500" />
                    <span>{project.metrics}</span>
                  </span>
                </div>

                {/* Title & Subtitle */}
                <div>
                  <h3 className="text-xl sm:text-2xl font-bold text-medici-950 dark:text-isabella-100 group-hover:text-brand-600 dark:group-hover:text-lemon-300 transition-colors">
                    {project.title}
                  </h3>
                  <p className="text-sm font-medium text-medici-600 dark:text-isabella-300/75 mt-1">
                    {project.subtitle}
                  </p>
                </div>

                {/* Project Summary */}
                <p className="text-sm sm:text-base text-medici-800/90 dark:text-isabella-200 leading-relaxed">
                  {project.description}
                </p>

                {/* Bullets */}
                <div className="space-y-2 pt-1 border-t border-isabella-300/60 dark:border-medici-700/70">
                  <div className="text-xs font-semibold text-medici-600 dark:text-isabella-300/75 uppercase tracking-wider pt-2">
                    Key Technical Highlights:
                  </div>
                  <ul className="space-y-2 text-xs sm:text-sm text-medici-800/90 dark:text-isabella-200">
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
                      className="text-xs font-mono px-2.5 py-1 rounded-md bg-isabella-200/80 dark:bg-medici-900 text-medici-800 dark:text-isabella-200 border border-isabella-300 dark:border-medici-700/70"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                {/* Links */}
                <div className="flex items-center gap-3 pt-2 border-t border-isabella-300/60 dark:border-medici-700/70">
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 px-4 py-2 text-xs sm:text-sm font-medium text-white bg-medici-900 hover:bg-medici-800 dark:bg-brand-600 dark:hover:bg-brand-500 rounded-xl shadow-sm transition-all hover:scale-[1.02]"
                  >
                    <FaGithub className="w-4 h-4" />
                    <span>View GitHub Repo</span>
                  </a>
                  <a
                    href={profileData.personal.github}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 px-3 py-2 text-xs sm:text-sm font-medium text-medici-700 dark:text-isabella-200 hover:text-brand-600 dark:hover:text-lemon-300 transition-colors"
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
