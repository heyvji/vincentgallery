import React, { useState } from 'react';
import { 
  Sparkles, 
  Brain, 
  Code2, 
  Database, 
  Wrench, 
  Terminal, 
  Check, 
  Lightbulb,
  HeartHandshake
} from 'lucide-react';
import { profileData } from '../data/profileData';

export default function Skills() {
  const { skills } = profileData;
  const categories = Object.keys(skills);
  const [activeCategory, setActiveCategory] = useState(categories[0]);

  const categoryIcons = {
    "AI & Machine Learning": Brain,
    "Full-Stack & Web": Code2,
    "Programming Languages": Terminal,
    "Databases & Cloud": Database,
    "Tools & Methodologies": Wrench,
  };

  const concepts = [
    "Data Structures & Algorithms",
    "System Design",
    "Object-Oriented Programming (OOP)",
    "Database Management Systems (DBMS)",
    "RESTful API Architecture",
    "CI/CD Pipelines",
    "Feature Engineering & Encoding",
    "Exploratory Data Analysis (EDA)",
    "Model Evaluation & Tuning",
    "Supervised Learning"
  ];

  const softSkills = [
    "Problem Solving & Critical Thinking",
    "Fluent Technical Communication",
    "Collaboration & Team Adaptability",
    "High Attention to Detail",
    "Agile & Cross-Functional Workflows"
  ];

  return (
    <section id="skills" className="py-24 bg-gray-50/50 dark:bg-gray-900/30 relative">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-16 space-y-3">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold uppercase tracking-wider bg-brand-50 dark:bg-brand-950/60 text-brand-600 dark:text-brand-400 border border-brand-200 dark:border-brand-800">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Technical Capabilities</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-gray-900 dark:text-white tracking-tight">
            Skills & Core Competencies
          </h2>
          <p className="text-gray-600 dark:text-gray-400 text-base sm:text-lg">
            A versatile toolkit spanning mathematical ML modeling to production web apps.
          </p>
        </div>

        {/* Category Tabs */}
        <div className="flex flex-wrap justify-center gap-2 sm:gap-3 mb-12">
          {categories.map((category) => {
            const Icon = categoryIcons[category] || Terminal;
            const isActive = activeCategory === category;
            return (
              <button
                key={category}
                onClick={() => setActiveCategory(category)}
                className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-medium transition-all duration-200 ${
                  isActive
                    ? 'bg-brand-600 text-white shadow-md shadow-brand-600/25 scale-[1.02]'
                    : 'glass-card text-gray-700 dark:text-gray-300 hover:text-brand-600 dark:hover:text-brand-400 hover:bg-gray-100 dark:hover:bg-gray-800'
                }`}
              >
                <Icon className="w-4 h-4" />
                <span>{category}</span>
              </button>
            );
          })}
        </div>

        {/* Active Category Skills Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 max-w-4xl mx-auto mb-16">
          {skills[activeCategory].map((skill, idx) => (
            <div 
              key={idx}
              className="glass-card p-4 rounded-xl border border-gray-200/80 dark:border-gray-800 flex flex-col justify-center space-y-2 hover:border-brand-500/40 transition-colors"
            >
              <div className="flex items-center justify-between text-sm font-semibold text-gray-800 dark:text-gray-200">
                <span>{skill.name}</span>
                <span className="text-xs font-mono text-brand-600 dark:text-brand-400">{skill.level}%</span>
              </div>
              <div className="w-full bg-gray-200 dark:bg-gray-800 h-2 rounded-full overflow-hidden">
                <div 
                  className="bg-gradient-to-r from-brand-600 to-teal-400 h-full rounded-full transition-all duration-500 ease-out"
                  style={{ width: `${skill.level}%` }}
                ></div>
              </div>
            </div>
          ))}
        </div>

        {/* Concepts & Soft Skills Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 max-w-4xl mx-auto">
          {/* Engineering Concepts */}
          <div className="glass-card p-6 rounded-2xl border border-gray-200/80 dark:border-gray-800 space-y-4">
            <div className="flex items-center gap-2.5 text-lg font-bold text-gray-900 dark:text-white">
              <Lightbulb className="w-5 h-5 text-amber-500" />
              <h3>Core Engineering Principles</h3>
            </div>
            <div className="flex flex-wrap gap-2">
              {concepts.map((concept, idx) => (
                <span 
                  key={idx}
                  className="text-xs font-medium px-3 py-1.5 rounded-lg bg-gray-100 dark:bg-gray-800/80 text-gray-700 dark:text-gray-300 border border-gray-200 dark:border-gray-700/60"
                >
                  {concept}
                </span>
              ))}
            </div>
          </div>

          {/* Professional & Soft Skills */}
          <div className="glass-card p-6 rounded-2xl border border-gray-200/80 dark:border-gray-800 space-y-4">
            <div className="flex items-center gap-2.5 text-lg font-bold text-gray-900 dark:text-white">
              <HeartHandshake className="w-5 h-5 text-brand-500" />
              <h3>Interpersonal & Leadership</h3>
            </div>
            <div className="flex flex-wrap gap-2">
              {softSkills.map((skill, idx) => (
                <span 
                  key={idx}
                  className="text-xs font-medium px-3 py-1.5 rounded-lg bg-brand-50/70 dark:bg-brand-950/40 text-brand-700 dark:text-brand-300 border border-brand-200/70 dark:border-brand-800/50"
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}
