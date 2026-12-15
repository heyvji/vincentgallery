import React from 'react';
import { ArrowUp, Heart, Terminal, Mail } from 'lucide-react';
import { FaGithub, FaLinkedin } from 'react-icons/fa';
import { profileData } from '../data/profileData';

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="border-t border-isabella-300 dark:border-medici-800 py-12 relative bg-isabella-50/70 dark:bg-medici-950/80">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 flex flex-col sm:flex-row items-center justify-between gap-6">
        
        {/* Left: Branding & Tag */}
        <div className="flex flex-col sm:flex-row items-center gap-3 text-center sm:text-left">
          <div className="w-8 h-8 rounded-lg bg-gradient-to-tr from-brand-600 via-brand-500 to-lemon-300 flex items-center justify-center text-white font-mono shadow-sm">
            <Terminal className="w-4 h-4" />
          </div>
          <div>
            <p className="text-sm font-semibold text-medici-950 dark:text-isabella-100">
              {profileData.personal.name}
            </p>
            <p className="text-xs text-medici-600 dark:text-isabella-300/75">
              AI/ML Engineer & Full-Stack Developer • Bengaluru, India
            </p>
          </div>
        </div>

        {/* Center: Social Icons */}
        <div className="flex items-center gap-4">
          <a
            href={profileData.personal.github}
            target="_blank"
            rel="noreferrer"
            className="text-medici-600 dark:text-isabella-300 hover:text-brand-600 dark:hover:text-lemon-300 transition-colors"
            title="GitHub"
          >
            <FaGithub className="w-4 h-4" />
          </a>
          <a
            href={profileData.personal.linkedin}
            target="_blank"
            rel="noreferrer"
            className="text-medici-600 dark:text-isabella-300 hover:text-brand-600 dark:hover:text-lemon-300 transition-colors"
            title="LinkedIn"
          >
            <FaLinkedin className="w-4 h-4" />
          </a>
          <a
            href={`mailto:${profileData.personal.email}`}
            className="text-medici-600 dark:text-isabella-300 hover:text-brand-500 transition-colors"
            title="Email"
          >
            <Mail className="w-4 h-4" />
          </a>
        </div>

        {/* Right: Scroll to top & Copyright */}
        <div className="flex items-center gap-4 text-xs text-medici-600 dark:text-isabella-300/75">
          <span>© {new Date().getFullYear()} Vijay M. All rights reserved.</span>
          <button
            onClick={scrollToTop}
            className="p-2 rounded-lg bg-isabella-200 dark:bg-medici-800 text-medici-800 dark:text-isabella-200 hover:bg-brand-600 hover:text-white dark:hover:bg-brand-600 dark:hover:text-white transition-colors shadow-sm"
            aria-label="Scroll to top"
            title="Back to Top"
          >
            <ArrowUp className="w-4 h-4" />
          </button>
        </div>

      </div>
    </footer>
  );
}
