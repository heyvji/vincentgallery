import React from 'react';
import { 
  Brain, 
  Code, 
  Workflow, 
  CheckCircle2, 
  GraduationCap, 
  Users, 
  Sparkles,
  Award
} from 'lucide-react';
import { profileData } from '../data/profileData';
  
export default function About() {
  const pillars = [
    {
      icon: Brain,
      title: "Predictive AI & Machine Learning",
      description: "Proven expertise formulating supervised machine learning pipelines, feature transformations from temporal/categorical data, and benchmarking 8+ classification algorithms to achieve peak real-world accuracy."
    },
    {
      icon: Code,
      title: "Modern Full-Stack Engineering",
      description: "Designing end-to-end web applications using React.js, Vite, and Tailwind CSS on the frontend, combined with Node.js, Express, and MongoDB backends for scalable data storage."
    },
    {
      icon: Workflow,
      title: "Model Deployment & Serving",
      description: "Bridging the gap between raw Python models and user-facing products by shipping responsive Streamlit interfaces, automated inference workflows, and interactive diagnostic dashboards."
    }
  ];

  const highlights = [
    "MCA Student with a strong dual mathematical & computer science foundation (B.Sc. CGPA 8.0)",
    "Hands-on industry experience as Data & AI/ML Intern at Medha Tech Solutions & Unified Mentor",
    "Deep exposure to NLP (sentiment analysis, text preprocessing) & classic ML algorithms",
    "Continuous learner: Attended 20+ tech summits & organized workshops at CMR University"
  ];

  return (
    <section id="about" className="py-24 relative">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-16 space-y-3">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold uppercase tracking-wider bg-brand-50 dark:bg-brand-950/60 text-brand-600 dark:text-brand-400 border border-brand-200 dark:border-brand-800">
            <Sparkles className="w-3.5 h-3.5" />
            <span>About Me</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-gray-900 dark:text-white tracking-tight">
            Building Intelligent, Scalable Software
          </h2>
          <p className="text-gray-600 dark:text-gray-400 text-base sm:text-lg">
            A synthesis of data-driven intelligence and full-stack craftsmanship.
          </p>
        </div>

        {/* Narrative & Highlights */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center mb-16">
          <div className="lg:col-span-6 space-y-5">
            <p className="text-gray-700 dark:text-gray-300 leading-relaxed text-base sm:text-lg">
              I am an aspiring AI/ML Engineer and Full-Stack Developer currently completing my Master of Computer Applications (MCA) at CMR University. With over a year of intensive internship experience across <strong className="text-brand-600 dark:text-brand-400 font-semibold">Medha Tech Solutions</strong> and <strong className="text-brand-600 dark:text-brand-400 font-semibold">Unified Mentor</strong>, I specialize in transforming raw, unstructured data into production-ready predictive systems.
            </p>
            <p className="text-gray-600 dark:text-gray-400 leading-relaxed text-base">
              My technical work spans the entire lifecycle: from exploratory data analysis, outlier mitigation, and feature engineering to training classification models (Random Forest, Logistic Regression, Gradient Boosting, CatBoost) and deploying them through intuitive web interfaces in Streamlit and React.
            </p>

            {/* Bulleted checkmarks */}
            <div className="pt-2 space-y-3">
              {highlights.map((item, idx) => (
                <div key={idx} className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-brand-500 shrink-0 mt-0.5" />
                  <span className="text-sm sm:text-base text-gray-700 dark:text-gray-300 font-medium">{item}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Quick Pillars */}
          <div className="lg:col-span-6 space-y-4">
            {pillars.map((pillar, idx) => {
              const Icon = pillar.icon;
              return (
                <div 
                  key={idx}
                  className="glass-card p-6 rounded-2xl border border-gray-200/80 dark:border-gray-800 flex gap-4 items-start group"
                >
                  <div className="w-12 h-12 rounded-xl bg-brand-50 dark:bg-brand-950/60 border border-brand-200 dark:border-brand-800/80 flex items-center justify-center text-brand-600 dark:text-brand-400 shrink-0 group-hover:scale-110 transition-transform">
                    <Icon className="w-6 h-6" />
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-1.5">
                      {pillar.title}
                    </h3>
                    <p className="text-sm text-gray-600 dark:text-gray-400 leading-relaxed">
                      {pillar.description}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

      </div>
    </section>
  );
}
