import React, { useState } from 'react';
import { 
  Mail, 
  Phone, 
  MapPin,
  Send, 
  Check, 
  Copy, 
  Sparkles, 
  ArrowUpRight 
} from 'lucide-react';
import { FaGithub, FaLinkedin } from 'react-icons/fa';
import { profileData } from '../data/profileData';

export default function Contact() {
  const { personal } = profileData;
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [copiedPhone, setCopiedPhone] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });
  const [submitted, setSubmitted] = useState(false);

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(personal.email);
    setCopiedEmail(true);
    setTimeout(() => setCopiedEmail(false), 2000);
  };

  const handleCopyPhone = () => {
    navigator.clipboard.writeText(personal.phone);
    setCopiedPhone(true);
    setTimeout(() => setCopiedPhone(false), 2000);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) return;

    // Create a mailto URI with prefilled fields for seamless zero-backend delivery
    const mailtoUrl = `mailto:${personal.email}?subject=${encodeURIComponent(
      formData.subject || `Inquiry from ${formData.name}`
    )}&body=${encodeURIComponent(
      `Name: ${formData.name}\nEmail: ${formData.email}\n\nMessage:\n${formData.message}`
    )}`;

    window.location.href = mailtoUrl;
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 5000);
  };

  return (
    <section id="contact" className="py-24 bg-isabella-200/60 dark:bg-medici-900/50 relative">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-16 space-y-3">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold uppercase tracking-wider bg-lemon-100 dark:bg-medici-800/80 text-brand-700 dark:text-lemon-200 border border-lemon-300/70 dark:border-lemon-300/25">
            <Sparkles className="w-3.5 h-3.5 text-brand-500" />
            <span>Connect & Collaborate</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-medici-950 dark:text-isabella-100 tracking-tight">
            Get In Touch
          </h2>
          <p className="text-medici-700/80 dark:text-isabella-300/80 text-base sm:text-lg">
            Have an open role, project opportunity, or want to discuss machine learning? Reach out anytime!
          </p>
        </div>

        {/* Contact Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          
          {/* Left: Contact Info & Quick Direct Channels */}
          <div className="lg:col-span-5 space-y-6">
            
            {/* Status Card */}
            <div className="glass-card p-6 rounded-2xl border border-brand-500/35 dark:border-brand-400/25 space-y-3">
              <div className="flex items-center gap-2 text-sm font-semibold text-brand-600 dark:text-lemon-300">
                <span className="w-2.5 h-2.5 rounded-full bg-brand-500 animate-pulse"></span>
                <span>Active Candidate Status</span>
              </div>
              <p className="text-sm text-medici-800/90 dark:text-isabella-200 leading-relaxed">
                I am currently open to full-time engineering roles, AI/ML opportunities, and challenging freelance technical projects in Bengaluru or Remote.
              </p>
            </div>

            {/* Direct Channels */}
            <div className="space-y-3">
              
              {/* Email Card */}
              <div className="glass-card p-4 rounded-xl border border-isabella-300/80 dark:border-medici-700/80 flex items-center justify-between gap-3">
                <div className="flex items-center gap-3 min-w-0">
                  <div className="w-10 h-10 rounded-lg bg-lemon-100 dark:bg-medici-900 flex items-center justify-center text-brand-600 dark:text-brand-400 shrink-0">
                    <Mail className="w-5 h-5" />
                  </div>
                  <div className="truncate">
                    <div className="text-xs text-medici-600 dark:text-isabella-300/75 font-medium">Email Address</div>
                    <a 
                      href={`mailto:${personal.email}`}
                      className="text-sm font-semibold text-medici-950 dark:text-isabella-100 hover:text-brand-600 dark:hover:text-lemon-300 transition-colors truncate block"
                    >
                      {personal.email}
                    </a>
                  </div>
                </div>
                <button
                  onClick={handleCopyEmail}
                  className="p-2 rounded-lg text-medici-600 dark:text-isabella-300 hover:text-brand-500 hover:bg-isabella-200 dark:hover:bg-medici-800 transition-colors shrink-0"
                  title="Copy Email"
                >
                  {copiedEmail ? <Check className="w-4 h-4 text-brand-500" /> : <Copy className="w-4 h-4" />}
                </button>
              </div>

              {/* Phone Card */}
              <div className="glass-card p-4 rounded-xl border border-isabella-300/80 dark:border-medici-700/80 flex items-center justify-between gap-3">
                <div className="flex items-center gap-3 min-w-0">
                  <div className="w-10 h-10 rounded-lg bg-lemon-100 dark:bg-medici-900 flex items-center justify-center text-medici-700 dark:text-lemon-300 shrink-0">
                    <Phone className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="text-xs text-medici-600 dark:text-isabella-300/75 font-medium">Phone Number</div>
                    <a 
                      href={`tel:${personal.phone.replace(/\s+/g, '')}`}
                      className="text-sm font-semibold text-medici-950 dark:text-isabella-100 hover:text-brand-600 dark:hover:text-lemon-300 transition-colors"
                    >
                      {personal.phone}
                    </a>
                  </div>
                </div>
                <button
                  onClick={handleCopyPhone}
                  className="p-2 rounded-lg text-medici-600 dark:text-isabella-300 hover:text-brand-500 hover:bg-isabella-200 dark:hover:bg-medici-800 transition-colors shrink-0"
                  title="Copy Phone"
                >
                  {copiedPhone ? <Check className="w-4 h-4 text-brand-500" /> : <Copy className="w-4 h-4" />}
                </button>
              </div>

              {/* Location Card */}
              <div className="glass-card p-4 rounded-xl border border-isabella-300/80 dark:border-medici-700/80 flex items-center gap-3">
                <div className="w-10 h-10 rounded-lg bg-brand-50 dark:bg-medici-900 flex items-center justify-center text-brand-600 dark:text-lemon-200 shrink-0">
                  <MapPin className="w-5 h-5" />
                </div>
                <div>
                  <div className="text-xs text-medici-600 dark:text-isabella-300/75 font-medium">Location</div>
                  <div className="text-sm font-semibold text-medici-950 dark:text-isabella-100">
                    {personal.location}
                  </div>
                </div>
              </div>

            </div>

            {/* Social Link Badges */}
            <div className="flex gap-3 pt-2">
              <a
                href={personal.linkedin}
                target="_blank"
                rel="noreferrer"
                className="flex-1 flex items-center justify-center gap-2 p-3 rounded-xl bg-medici-700 text-isabella-50 hover:bg-medici-600 shadow-sm transition-all hover:scale-[1.02]"
              >
                <FaLinkedin className="w-4 h-4" />
                <span className="text-xs sm:text-sm font-semibold">LinkedIn</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
              <a
                href={personal.github}
                target="_blank"
                rel="noreferrer"
                className="flex-1 flex items-center justify-center gap-2 p-3 rounded-xl bg-medici-950 dark:bg-medici-800 text-isabella-100 hover:bg-medici-900 dark:hover:bg-medici-700 shadow-sm border border-medici-700/60 transition-all hover:scale-[1.02]"
              >
                <FaGithub className="w-4 h-4" />
                <span className="text-xs sm:text-sm font-semibold">GitHub</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
            </div>

          </div>

          {/* Right: Interactive Message Form */}
          <div className="lg:col-span-7">
            <div className="glass-card p-6 sm:p-8 rounded-2xl border border-isabella-300/80 dark:border-medici-700/80">
              <h3 className="text-xl font-bold text-medici-950 dark:text-isabella-100 mb-2">
                Send Direct Message
              </h3>
              <p className="text-xs sm:text-sm text-medici-600 dark:text-isabella-300/75 mb-6">
                Fill out this quick form to send me an email directly.
              </p>

              {submitted && (
                <div className="mb-6 p-4 rounded-xl bg-lemon-100 dark:bg-medici-900 border border-lemon-300 dark:border-lemon-300/30 text-medici-900 dark:text-lemon-200 text-sm flex items-center gap-2.5">
                  <Check className="w-5 h-5 text-brand-500 shrink-0" />
                  <span>Your email client was opened with your message ready to send!</span>
                </div>
              )}

              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-medici-800 dark:text-isabella-200 mb-1.5 uppercase tracking-wider">
                      Your Name *
                    </label>
                    <input
                      type="text"
                      required
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      placeholder="e.g. Priya Sharma"
                      className="w-full px-4 py-2.5 text-sm rounded-xl bg-isabella-50/90 dark:bg-medici-900/80 border border-isabella-300 dark:border-medici-700 text-medici-950 dark:text-isabella-100 placeholder-medici-400 focus:outline-none focus:ring-2 focus:ring-brand-500/50"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-medici-800 dark:text-isabella-200 mb-1.5 uppercase tracking-wider">
                      Your Email *
                    </label>
                    <input
                      type="email"
                      required
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      placeholder="e.g. priya@company.com"
                      className="w-full px-4 py-2.5 text-sm rounded-xl bg-isabella-50/90 dark:bg-medici-900/80 border border-isabella-300 dark:border-medici-700 text-medici-950 dark:text-isabella-100 placeholder-medici-400 focus:outline-none focus:ring-2 focus:ring-brand-500/50"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-medici-800 dark:text-isabella-200 mb-1.5 uppercase tracking-wider">
                    Subject
                  </label>
                  <input
                    type="text"
                    value={formData.subject}
                    onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                    placeholder="e.g. Job Opportunity / Collaboration / Inquiry"
                    className="w-full px-4 py-2.5 text-sm rounded-xl bg-isabella-50/90 dark:bg-medici-900/80 border border-isabella-300 dark:border-medici-700 text-medici-950 dark:text-isabella-100 placeholder-medici-400 focus:outline-none focus:ring-2 focus:ring-brand-500/50"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-medici-800 dark:text-isabella-200 mb-1.5 uppercase tracking-wider">
                    Message *
                  </label>
                  <textarea
                    required
                    rows="4"
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    placeholder="Hi Vijay, I came across your portfolio and wanted to reach out regarding..."
                    className="w-full px-4 py-2.5 text-sm rounded-xl bg-isabella-50/90 dark:bg-medici-900/80 border border-isabella-300 dark:border-medici-700 text-medici-950 dark:text-isabella-100 placeholder-medici-400 focus:outline-none focus:ring-2 focus:ring-brand-500/50 resize-none"
                  ></textarea>
                </div>

                <button
                  type="submit"
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl font-medium text-white bg-brand-600 hover:bg-brand-500 shadow-md shadow-brand-600/20 transition-all hover:scale-[1.02]"
                >
                  <Send className="w-4 h-4" />
                  <span>Send Message</span>
                </button>
              </form>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
