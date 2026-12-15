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
    <section id="skills" className="py-24 bg-isabella-200/60 dark:bg-medici-900/50 relative">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-16 space-y-3">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold uppercase tracking-wider bg-lemon-100 dark:bg-medici-800/80 text-brand-700 dark:text-lemon-200 border border-lemon-300/70 dark:border-lemon-300/25">
            <Sparkles className="w-3.5 h-3.5 text-brand-500" />
            <span>Technical Capabilities</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-medici-950 dark:text-isabella-100 tracking-tight">
            Skills & Core Competencies
          </h2>
          <p className="text-medici-700/80 dark:text-isabella-300/80 text-base sm:text-lg">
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
                    : 'glass-card text-medici-800 dark:text-isabella-200 hover:text-brand-600 dark:hover:text-lemon-300 hover:bg-lemon-50 dark:hover:bg-medici-800'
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
              className="glass-card p-4 rounded-xl border border-isabella-300/80 dark:border-medici-700/80 flex flex-col justify-center space-y-2 hover:border-brand-500/40 transition-colors"
            >
              <div className="flex items-center justify-between text-sm font-semibold text-medici-900 dark:text-isabella-100">
                <span>{skill.name}</span>
                <span className="text-xs font-mono text-brand-600 dark:text-lemon-300">{skill.level}%</span>
              </div>
              <div className="w-full bg-isabella-300/70 dark:bg-medici-950 h-2 rounded-full overflow-hidden">
                <div 
                  className="bg-gradient-to-r from-brand-600 via-brand-500 to-lemon-400 h-full rounded-full transition-all duration-500 ease-out"
                  style={{ width: `${skill.level}%` }}
                ></div>
              </div>
            </div>
          ))}
        </div>

        {/* Concepts & Soft Skills Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 max-w-4xl mx-auto">
          {/* Engineering Concepts */}
          <div className="glass-card p-6 rounded-2xl border border-isabella-300/80 dark:border-medici-700/80 space-y-4">
            <div className="flex items-center gap-2.5 text-lg font-bold text-medici-950 dark:text-isabella-100">
              <Lightbulb className="w-5 h-5 text-brand-500 dark:text-lemon-300" />
              <h3>Core Engineering Principles</h3>
            </div>
            <div className="flex flex-wrap gap-2">
              {concepts.map((concept, idx) => (
                <span 
                  key={idx}
                  className="text-xs font-medium px-3 py-1.5 rounded-lg bg-isabella-200/80 dark:bg-medici-900/90 text-medici-800 dark:text-isabella-200 border border-isabella-300 dark:border-medici-700/70"
                >
                  {concept}
                </span>
              ))}
            </div>
          </div>

          {/* Professional & Soft Skills */}
          <div className="glass-card p-6 rounded-2xl border border-isabella-300/80 dark:border-medici-700/80 space-y-4">
            <div className="flex items-center gap-2.5 text-lg font-bold text-medici-950 dark:text-isabella-100">
              <HeartHandshake className="w-5 h-5 text-brand-500" />
              <h3>Interpersonal & Leadership</h3>
            </div>
            <div className="flex flex-wrap gap-2">
              {softSkills.map((skill, idx) => (
                <span 
                  key={idx}
                  className="text-xs font-medium px-3 py-1.5 rounded-lg bg-lemon-100/90 dark:bg-medici-900/80 text-medici-900 dark:text-lemon-200 border border-lemon-300/80 dark:border-lemon-300/25"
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
