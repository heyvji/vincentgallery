import React from 'react';
import {
  Mail, 
  Phone, 
  MapPin, 
  ArrowRight, 
  Sparkles, 
  Download,
  Code2,
  BrainCircuit,
  Layers,
  Database
} from 'lucide-react';
import { FaGithub, FaLinkedin } from 'react-icons/fa';
import { profileData } from '../data/profileData';

export default function Hero() {
  const { personal, stats } = profileData;

  return (
    <section id="hero" className="relative min-h-screen pt-32 pb-20 flex items-center justify-center overflow-hidden">
      {/* Background glow effects */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[550px] h-[550px] bg-brand-500/15 dark:bg-brand-500/12 rounded-full blur-3xl pointer-events-none -z-10"></div>
      <div className="absolute top-1/3 -right-20 w-[400px] h-[400px] bg-lemon-300/25 dark:bg-lemon-300/10 rounded-full blur-3xl pointer-events-none -z-10"></div>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Column: Bio & Calls to Action */}
          <div className="lg:col-span-7 space-y-6 text-center lg:text-left">
            
            {/* Status Pill */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs sm:text-sm font-medium bg-lemon-100 dark:bg-medici-800/80 text-medici-800 dark:text-lemon-200 border border-lemon-300/70 dark:border-lemon-300/25 shadow-sm">
              <span className="w-2 h-2 rounded-full bg-brand-500 animate-ping"></span>
              <span>{personal.status}</span>
            </div>

            {/* Main Headline */}
            <div className="space-y-2">
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-medici-950 dark:text-isabella-100 leading-[1.15]">
                Hi, I'm <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-600 via-brand-500 to-lemon-500 dark:from-brand-400 dark:via-brand-300 dark:to-lemon-200">{personal.name}</span>
              </h1>
              <p className="text-xl sm:text-2xl font-semibold text-medici-700 dark:text-isabella-200">
                {personal.title}
              </p>
            </div>

            {/* Description */}
            <p className="text-base sm:text-lg text-medici-700/85 dark:text-isabella-300/80 max-w-2xl leading-relaxed mx-auto lg:mx-0">
              {personal.bio}
            </p>

            {/* Location & Contact Meta */}
            <div className="flex flex-wrap items-center justify-center lg:justify-start gap-4 text-sm text-medici-600 dark:text-isabella-300/75">
              <span className="flex items-center gap-1.5">
                <MapPin className="w-4 h-4 text-brand-500" />
                {personal.location}
              </span>
              <span className="hidden sm:inline">•</span>
              <a 
                href={`mailto:${personal.email}`}
                className="flex items-center gap-1.5 hover:text-brand-500 transition-colors"
              >
                <Mail className="w-4 h-4 text-brand-500" />
                {personal.email}
              </a>
              <span className="hidden sm:inline">•</span>
              <a 
                href={`tel:${personal.phone.replace(/\s+/g, '')}`}
                className="flex items-center gap-1.5 hover:text-brand-500 transition-colors"
              >
                <Phone className="w-4 h-4 text-brand-500" />
                {personal.phone}
              </a>
            </div>

            {/* Primary Action Buttons */}
            <div className="flex flex-wrap items-center justify-center lg:justify-start gap-4 pt-2">
              <a
                href="#projects"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-xl font-medium text-white bg-brand-600 hover:bg-brand-500 shadow-lg shadow-brand-600/25 transition-all hover:shadow-brand-600/35 hover:-translate-y-0.5"
              >
                <span>Explore Projects</span>
                <ArrowRight className="w-4 h-4" />
              </a>

              <a
                href="#contact"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-xl font-medium text-medici-900 dark:text-isabella-100 bg-isabella-50 dark:bg-medici-800 border border-isabella-300 dark:border-medici-700 hover:border-brand-500/60 hover:bg-lemon-50 dark:hover:bg-medici-700 shadow-sm transition-all hover:-translate-y-0.5"
              >
                <span>Get In Touch</span>
              </a>

              <a
                href={personal.github}
                target="_blank"
                rel="noreferrer"
                className="p-3 rounded-xl text-medici-700 dark:text-isabella-200 bg-isabella-50 dark:bg-medici-800 border border-isabella-300 dark:border-medici-700 hover:text-brand-600 dark:hover:text-lemon-300 hover:border-brand-500/60 transition-all hover:-translate-y-0.5"
                title="View GitHub Profile"
              >
                <FaGithub className="w-5 h-5" />
              </a>

              <a
                href={personal.linkedin}
                target="_blank"
                rel="noreferrer"
                className="p-3 rounded-xl text-medici-700 dark:text-isabella-200 bg-isabella-50 dark:bg-medici-800 border border-isabella-300 dark:border-medici-700 hover:text-brand-600 dark:hover:text-lemon-300 hover:border-brand-500/60 transition-all hover:-translate-y-0.5"
                title="View LinkedIn Profile"
              >
                <FaLinkedin className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Right Column: Code/Terminal Card & Core Pillars */}
          <div className="lg:col-span-5">
            <div className="glass-card rounded-2xl p-5 sm:p-6 shadow-2xl relative overflow-hidden border border-isabella-300/80 dark:border-medici-700/80">
              {/* Terminal Window Header */}
              <div className="flex items-center justify-between pb-4 mb-4 border-b border-isabella-300/70 dark:border-medici-700">
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full bg-brand-500"></div>
                  <div className="w-3 h-3 rounded-full bg-lemon-400"></div>
                  <div className="w-3 h-3 rounded-full bg-medici-400"></div>
                </div>
                <div className="text-xs font-mono text-medici-600 dark:text-isabella-300/80 flex items-center gap-1.5">
                  <Sparkles className="w-3.5 h-3.5 text-brand-500" />
                  <span>vijay-m.py</span>
                </div>
              </div>

              {/* Code Snippet */}
              <div className="font-mono text-xs sm:text-sm text-medici-900 dark:text-isabella-100 space-y-2 leading-relaxed">
                <div>
                  <span className="text-brand-600 dark:text-brand-400">class</span>{' '}
                  <span className="text-medici-600 dark:text-lemon-200 font-bold">Engineer</span>:
                </div>
                <div className="pl-4">
                  <span className="text-medici-500 dark:text-medici-300">def</span>{' '}
                  <span className="text-brand-600 dark:text-lemon-300">__init__</span>(self):
                </div>
                <div className="pl-8 space-y-1 text-medici-700 dark:text-isabella-200">
                  <p>self.name = <span className="text-brand-600 dark:text-brand-300">"Vijay M"</span></p>
                  <p>self.role = <span className="text-brand-600 dark:text-brand-300">"AI/ML & Full-Stack"</span></p>
                  <p>self.focus = [<span className="text-medici-600 dark:text-lemon-200">"Predictive ML"</span>, <span className="text-medici-600 dark:text-lemon-200">"NLP"</span>, <span className="text-medici-600 dark:text-lemon-200">"React"</span>, <span className="text-medici-600 dark:text-lemon-200">"MERN"</span>]</p>
                  <p>self.education = <span className="text-brand-600 dark:text-brand-300">"MCA (2024-2026)"</span></p>
                  <p>self.location = <span className="text-brand-600 dark:text-brand-300">"Bengaluru, IN"</span></p>
                </div>
                <div className="pl-4 pt-2">
                  <span className="text-medici-500 dark:text-medici-300">def</span>{' '}
                  <span className="text-brand-600 dark:text-lemon-300">solve_problem</span>(self, data, scale):
                </div>
                <div className="pl-8 text-medici-700 dark:text-lemon-200">
                  return <span className="text-brand-600 dark:text-brand-400">model</span>.fit(data).deploy(scale)
                </div>
              </div>

              {/* Quick Tech Highlights Footer */}
              <div className="mt-6 pt-4 border-t border-isabella-300/70 dark:border-medici-700 grid grid-cols-2 gap-3">
                <div className="flex items-center gap-2 text-xs font-medium text-medici-700 dark:text-isabella-200">
                  <BrainCircuit className="w-4 h-4 text-brand-500" />
                  <span>AI/ML & Scikit-Learn</span>
                </div>
                <div className="flex items-center gap-2 text-xs font-medium text-medici-700 dark:text-isabella-200">
                  <Layers className="w-4 h-4 text-medici-500 dark:text-lemon-300" />
                  <span>React & Node.js</span>
                </div>
                <div className="flex items-center gap-2 text-xs font-medium text-medici-700 dark:text-isabella-200">
                  <Code2 className="w-4 h-4 text-brand-600 dark:text-brand-400" />
                  <span>Python & JavaScript</span>
                </div>
                <div className="flex items-center gap-2 text-xs font-medium text-medici-700 dark:text-isabella-200">
                  <Database className="w-4 h-4 text-medici-600 dark:text-lemon-200" />
                  <span>SQL & MongoDB</span>
                </div>
              </div>
            </div>
          </div>

        </div>

        {/* Stats Grid */}
        <div className="mt-16 grid grid-cols-2 sm:grid-cols-4 gap-4 sm:gap-6">
          {stats.map((stat, idx) => (
            <div 
              key={idx} 
              className="glass-card p-5 rounded-2xl text-center border border-isabella-300/70 dark:border-medici-700/80"
            >
              <div className="text-2xl sm:text-3xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-brand-600 to-brand-400 dark:from-brand-400 dark:to-lemon-200 mb-1">
                {stat.value}
              </div>
              <div className="text-xs sm:text-sm font-medium text-medici-600 dark:text-isabella-300/80">
                {stat.label}
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
