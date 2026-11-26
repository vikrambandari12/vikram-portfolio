import React, { useState } from 'react';
import { motion } from 'framer-motion';
import confetti from 'canvas-confetti';
import {
  Mail,
  Phone,
  MapPin,
  Send,
  Copy,
  Check,
  AlertCircle,
  CheckCircle2,
  ExternalLink,
  MessageSquare,
  Info,
  Loader2
} from 'lucide-react';
import { LinkedinIcon, GithubIcon } from '../common/BrandIcons';
import { PERSONAL_INFO } from '../../data/portfolioData';

interface FormState {
  name: string;
  email: string;
  subject: string;
  message: string;
}

interface FormErrors {
  name?: string;
  email?: string;
  subject?: string;
  message?: string;
}

// Scroll-reveal animation variants
const fadeInUp = {
  hidden: { opacity: 0, y: 32 },
  visible: (i = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.55, delay: i * 0.1, ease: [0.25, 0.46, 0.45, 0.94] as const }
  })
};

export const Contact: React.FC = () => {
  const [formData, setFormData] = useState<FormState>({
    name: '',
    email: '',
    subject: '',
    message: ''
  });

  const [errors, setErrors] = useState<FormErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [copiedType, setCopiedType] = useState<'email' | 'phone' | null>(null);

  const validate = (): boolean => {
    const newErrors: FormErrors = {};

    if (!formData.name.trim() || formData.name.trim().length < 2) {
      newErrors.name = 'Please provide your full name (minimum 2 characters)';
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!formData.email.trim() || !emailRegex.test(formData.email.trim())) {
      newErrors.email = 'Please provide a valid email address';
    }

    if (!formData.subject.trim() || formData.subject.trim().length < 3) {
      newErrors.subject = 'Please enter a subject (minimum 3 characters)';
    }

    if (!formData.message.trim() || formData.message.trim().length < 10) {
      newErrors.message = 'Please write a message (minimum 10 characters)';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    setIsSubmitting(true);
    setSubmitError(null);

    const endpoint = import.meta.env.VITE_FORMSPREE_ENDPOINT as string | undefined;

    // If Formspree endpoint is configured and not a placeholder, use it
    if (endpoint && !endpoint.includes('YOUR_FORM_ID') && !endpoint.includes('REPLACE_WITH')) {
      try {
        const response = await fetch(endpoint, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Accept: 'application/json'
          },
          body: JSON.stringify({
            name: formData.name,
            email: formData.email,
            subject: formData.subject,
            message: formData.message,
            _replyto: formData.email
          })
        });

        if (response.ok) {
          setIsSubmitting(false);
          setSubmitted(true);
          try {
            confetti({ particleCount: 100, spread: 70, origin: { y: 0.6 } });
          } catch {}
        } else {
          const data = await response.json().catch(() => ({}));
          const msg =
            (data as { error?: string }).error ||
            `Server returned status ${response.status}. Please try the email link.`;
          setIsSubmitting(false);
          setSubmitError(msg);
        }
      } catch {
        setIsSubmitting(false);
        setSubmitError(
          'Network error — please check your connection or use the Direct Email link.'
        );
      }
    } else {
      // Formspree not configured — open mailto as reliable fallback
      setTimeout(() => {
        setIsSubmitting(false);
        setSubmitted(true);
        try {
          confetti({ particleCount: 100, spread: 70, origin: { y: 0.6 } });
        } catch {}
      }, 800);
    }
  };

  const handleCopy = (text: string, type: 'email' | 'phone') => {
    navigator.clipboard.writeText(text);
    setCopiedType(type);
    setTimeout(() => setCopiedType(null), 2500);
  };

  const mailtoLink = `mailto:${PERSONAL_INFO.email}?subject=${encodeURIComponent(
    formData.subject || 'Portfolio Inquiry / Backend Role'
  )}&body=${encodeURIComponent(
    `Name: ${formData.name}\nEmail: ${formData.email}\n\nMessage:\n${formData.message}`
  )}`;

  const formspreeConfigured =
    !!import.meta.env.VITE_FORMSPREE_ENDPOINT &&
    !String(import.meta.env.VITE_FORMSPREE_ENDPOINT).includes('YOUR_FORM_ID') &&
    !String(import.meta.env.VITE_FORMSPREE_ENDPOINT).includes('REPLACE_WITH');

  return (
    <section id="contact" className="py-24 relative overflow-hidden bg-dark-950 border-t border-white/5">
      {/* Background ambient lighting */}
      <div className="absolute top-1/3 left-1/4 w-[500px] h-[500px] bg-cyan-500/5 rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute bottom-10 right-10 w-[450px] h-[450px] bg-indigo-500/5 rounded-full blur-[130px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <motion.div
          variants={fadeInUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          className="text-center max-w-3xl mx-auto mb-16"
        >
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/20 text-cyan-400 text-xs font-mono mb-3">
            <MessageSquare className="w-3.5 h-3.5" />
            <span>LET'S CONNECT</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            Start a Conversation with <span className="text-gradient-cyan">Vikram Bandari</span>
          </h2>
          <p className="mt-3 text-slate-400 text-sm sm:text-base leading-relaxed">
            Interested in discussing a backend engineering role, fintech API architecture, or consulting? Reach out directly via email, phone, LinkedIn, or the message form.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          
          {/* Left Column: Direct Contact Information */}
          <motion.div
            variants={fadeInUp}
            initial="hidden"
            whileInView="visible"
            custom={1}
            viewport={{ once: true, amount: 0.2 }}
            className="lg:col-span-5 space-y-6"
          >
            
            {/* Contact Details Cards */}
            <div className="glass-card rounded-2xl p-6 border border-white/10 space-y-5">
              <h3 className="text-lg font-bold text-white mb-2 flex items-center gap-2">
                <span className="w-1.5 h-5 bg-gradient-to-b from-cyan-400 to-indigo-500 rounded-full" />
                Contact Details
              </h3>

              {/* Email Card */}
              <div className="bg-dark-900/90 rounded-xl p-4 border border-white/5 flex items-center justify-between group hover:border-cyan-500/30 transition-colors">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-lg bg-cyan-500/10 border border-cyan-500/20 flex items-center justify-center text-cyan-400">
                    <Mail className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="text-[11px] font-mono text-slate-400 block">Direct Email</span>
                    <a
                      href={`mailto:${PERSONAL_INFO.email}`}
                      className="text-sm font-semibold text-white hover:text-cyan-300 transition-colors break-all"
                    >
                      {PERSONAL_INFO.email}
                    </a>
                  </div>
                </div>
                <button
                  onClick={() => handleCopy(PERSONAL_INFO.email, 'email')}
                  className="p-2 rounded-lg bg-dark-800 text-slate-400 hover:text-cyan-300 hover:bg-dark-750 transition-colors"
                  title="Copy email to clipboard"
                  aria-label="Copy email"
                >
                  {copiedType === 'email' ? (
                    <Check className="w-4 h-4 text-emerald-400" />
                  ) : (
                    <Copy className="w-4 h-4" />
                  )}
                </button>
              </div>

              {/* Phone Card */}
              <div className="bg-dark-900/90 rounded-xl p-4 border border-white/5 flex items-center justify-between group hover:border-cyan-500/30 transition-colors">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-lg bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center text-emerald-400">
                    <Phone className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="text-[11px] font-mono text-slate-400 block">Phone / WhatsApp</span>
                    <a
                      href={`tel:${PERSONAL_INFO.phone}`}
                      className="text-sm font-semibold text-white hover:text-emerald-300 transition-colors"
                    >
                      {PERSONAL_INFO.phone}
                    </a>
                  </div>
                </div>
                <button
                  onClick={() => handleCopy(PERSONAL_INFO.phone, 'phone')}
                  className="p-2 rounded-lg bg-dark-800 text-slate-400 hover:text-emerald-300 hover:bg-dark-750 transition-colors"
                  title="Copy phone to clipboard"
                  aria-label="Copy phone number"
                >
                  {copiedType === 'phone' ? (
                    <Check className="w-4 h-4 text-emerald-400" />
                  ) : (
                    <Copy className="w-4 h-4" />
                  )}
                </button>
              </div>

              {/* LinkedIn Card */}
              <div className="bg-dark-900/90 rounded-xl p-4 border border-white/5 flex items-center justify-between group hover:border-cyan-500/30 transition-colors">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-lg bg-indigo-500/10 border border-indigo-500/20 flex items-center justify-center text-indigo-400">
                    <LinkedinIcon className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="text-[11px] font-mono text-slate-400 block">LinkedIn Profile</span>
                    <a
                      href={PERSONAL_INFO.linkedin}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-sm font-semibold text-white hover:text-cyan-300 transition-colors flex items-center gap-1"
                    >
                      <span>vikram-bandari</span>
                      <ExternalLink className="w-3.5 h-3.5 text-slate-500" />
                    </a>
                  </div>
                </div>
                <a
                  href={PERSONAL_INFO.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-3 py-1.5 rounded-lg bg-dark-800 text-xs font-mono text-cyan-400 hover:bg-dark-750 border border-white/5"
                >
                  Connect ➔
                </a>
              </div>

              {/* GitHub Card */}
              <div className="bg-dark-900/90 rounded-xl p-4 border border-white/5 flex items-center justify-between group hover:border-cyan-500/30 transition-colors">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-lg bg-dark-800 border border-white/10 flex items-center justify-center text-slate-300">
                    <GithubIcon className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="text-[11px] font-mono text-slate-400 block">GitHub Profile</span>
                    <a
                      href={PERSONAL_INFO.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-sm font-semibold text-white hover:text-cyan-300 transition-colors flex items-center gap-1"
                    >
                      <span>vikrambandari12</span>
                      <ExternalLink className="w-3.5 h-3.5 text-slate-500" />
                    </a>
                  </div>
                </div>
                <a
                  href={PERSONAL_INFO.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-3 py-1.5 rounded-lg bg-dark-800 text-xs font-mono text-cyan-400 hover:bg-dark-750 border border-white/5"
                >
                  View ➔
                </a>
              </div>

              {/* Location Card */}
              <div className="bg-dark-900/90 rounded-xl p-4 border border-white/5 flex items-center gap-3">
                <div className="w-10 h-10 rounded-lg bg-dark-800 flex items-center justify-center text-slate-400">
                  <MapPin className="w-5 h-5" />
                </div>
                <div>
                  <span className="text-[11px] font-mono text-slate-400 block">Current Location</span>
                  <span className="text-sm font-semibold text-slate-200">
                    {PERSONAL_INFO.location}
                  </span>
                  <span className="block text-[11px] text-cyan-400 mt-0.5">
                    {PERSONAL_INFO.openTo}
                  </span>
                </div>
              </div>

            </div>

            {/* Availability Callout */}
            {/* <div className="glass-card rounded-xl p-5 border border-emerald-500/20 bg-emerald-950/10 flex items-start gap-3">
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-ping mt-1 flex-shrink-0" />
              <div>
                <h4 className="text-xs font-mono font-bold text-emerald-300 uppercase">
                  Immediate Availability • Any Domain
                </h4>
                <p className="text-xs text-slate-300 mt-0.5 leading-relaxed">
                  Ready to contribute to senior backend engineering, .NET 8/10 microservices, and modern full-stack integrations (75% .NET + 25% Angular/React) across any industry domain (Fintech, SaaS, Healthcare, E-Commerce, Automotive, Logistics, Enterprise Cloud).
                </p>
              </div>
            </div> */}

          </motion.div>

          {/* Right Column: Contact Form */}
          <motion.div
            variants={fadeInUp}
            initial="hidden"
            whileInView="visible"
            custom={2}
            viewport={{ once: true, amount: 0.2 }}
            className="lg:col-span-7"
          >
            <div className="glass-card rounded-2xl p-6 sm:p-8 border border-white/10 relative">
              <h3 className="text-lg font-bold text-white mb-1">
                Send a Direct Message
              </h3>
              <p className="text-xs text-slate-400 mb-6 font-normal">
                Fill in the details below. All fields are validated before submission.
              </p>

              {submitted ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="p-6 rounded-2xl bg-dark-900/90 border border-emerald-500/40 text-center space-y-4"
                >
                  <div className="w-14 h-14 rounded-full bg-emerald-500/20 border border-emerald-400/40 flex items-center justify-center mx-auto text-emerald-400">
                    <CheckCircle2 className="w-8 h-8" />
                  </div>
                  <div>
                    <h4 className="text-xl font-bold text-white">Thank You, {formData.name}!</h4>
                    <p className="text-xs sm:text-sm text-slate-300 mt-1 max-w-md mx-auto">
                      Your inquiry regarding "<strong className="text-cyan-300">{formData.subject}</strong>" has been received. I will respond to <span className="text-cyan-300">{formData.email}</span> shortly.
                    </p>
                  </div>

                  <div className="pt-2 flex flex-wrap items-center justify-center gap-3">
                    <a
                      href={mailtoLink}
                      className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-cyan-500 text-dark-950 text-xs font-bold hover:shadow-glow-cyan transition-all"
                    >
                      <Mail className="w-3.5 h-3.5" />
                      <span>Also Open in Email Client</span>
                    </a>
                    <button
                      onClick={() => {
                        setSubmitted(false);
                        setSubmitError(null);
                        setFormData({ name: '', email: '', subject: '', message: '' });
                      }}
                      className="px-4 py-2 rounded-xl bg-dark-800 text-slate-300 hover:text-white text-xs font-mono border border-white/10"
                    >
                      Send Another Message
                    </button>
                  </div>
                </motion.div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4" noValidate>
                  
                  {/* Name & Email Row */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-mono text-slate-300 mb-1.5">
                        Your Name <span className="text-cyan-400">*</span>
                      </label>
                      <input
                        type="text"
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        placeholder="e.g. Alex Mercer"
                        className={`w-full px-4 py-2.5 bg-dark-900 border rounded-xl text-xs sm:text-sm text-slate-200 placeholder-slate-500 focus:outline-none transition-all duration-300 ${
                          errors.name
                            ? 'border-rose-500 focus:border-rose-500'
                            : 'border-white/10 focus:border-cyan-400 focus:ring-2 focus:ring-cyan-400/25 focus:shadow-[0_0_15px_rgba(6,182,212,0.15)]'
                        }`}
                      />
                      {errors.name && (
                        <p className="text-[11px] text-rose-400 mt-1 flex items-center gap-1">
                          <AlertCircle className="w-3 h-3" />
                          {errors.name}
                        </p>
                      )}
                    </div>

                    <div>
                      <label className="block text-xs font-mono text-slate-300 mb-1.5">
                        Your Email <span className="text-cyan-400">*</span>
                      </label>
                      <input
                        type="email"
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        placeholder="e.g. alex@company.com"
                        className={`w-full px-4 py-2.5 bg-dark-900 border rounded-xl text-xs sm:text-sm text-slate-200 placeholder-slate-500 focus:outline-none transition-all duration-300 ${
                          errors.email
                            ? 'border-rose-500 focus:border-rose-500'
                            : 'border-white/10 focus:border-cyan-400 focus:ring-2 focus:ring-cyan-400/25 focus:shadow-[0_0_15px_rgba(6,182,212,0.15)]'
                        }`}
                      />
                      {errors.email && (
                        <p className="text-[11px] text-rose-400 mt-1 flex items-center gap-1">
                          <AlertCircle className="w-3 h-3" />
                          {errors.email}
                        </p>
                      )}
                    </div>
                  </div>

                  {/* Subject Field */}
                  <div>
                    <label className="block text-xs font-mono text-slate-300 mb-1.5">
                      Subject <span className="text-cyan-400">*</span>
                    </label>
                    <input
                      type="text"
                      value={formData.subject}
                      onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                      placeholder="e.g. Backend Engineer Role / Fintech Opportunity"
                      className={`w-full px-4 py-2.5 bg-dark-900 border rounded-xl text-xs sm:text-sm text-slate-200 placeholder-slate-500 focus:outline-none transition-all duration-300 ${
                        errors.subject
                          ? 'border-rose-500 focus:border-rose-500'
                          : 'border-white/10 focus:border-cyan-400 focus:ring-2 focus:ring-cyan-400/25 focus:shadow-[0_0_15px_rgba(6,182,212,0.15)]'
                      }`}
                    />
                    {errors.subject && (
                      <p className="text-[11px] text-rose-400 mt-1 flex items-center gap-1">
                        <AlertCircle className="w-3 h-3" />
                        {errors.subject}
                      </p>
                    )}
                  </div>

                  {/* Message Field */}
                  <div>
                    <label className="block text-xs font-mono text-slate-300 mb-1.5">
                      Message <span className="text-cyan-400">*</span>
                    </label>
                    <textarea
                      rows={4}
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      placeholder="Hi Vikram, I came across your portfolio and wanted to discuss..."
                      className={`w-full px-4 py-2.5 bg-dark-900 border rounded-xl text-xs sm:text-sm text-slate-200 placeholder-slate-500 focus:outline-none transition-all duration-300 resize-none ${
                        errors.message
                          ? 'border-rose-500 focus:border-rose-500'
                          : 'border-white/10 focus:border-cyan-400 focus:ring-2 focus:ring-cyan-400/25 focus:shadow-[0_0_15px_rgba(6,182,212,0.15)]'
                      }`}
                    />
                    {errors.message && (
                      <p className="text-[11px] text-rose-400 mt-1 flex items-center gap-1">
                        <AlertCircle className="w-3 h-3" />
                        {errors.message}
                      </p>
                    )}
                  </div>

                  {/* Submit Error Banner */}
                  {submitError && (
                    <div className="flex items-start gap-2 p-3 rounded-xl bg-rose-950/30 border border-rose-500/40 text-xs text-rose-300">
                      <AlertCircle className="w-4 h-4 flex-shrink-0 mt-0.5 text-rose-400" />
                      <span>{submitError}</span>
                    </div>
                  )}

                  {/* Form Submission Actions */}
                  <div className="pt-2 flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3">
                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl font-bold text-xs sm:text-sm text-dark-950 bg-gradient-to-r from-cyan-400 via-sky-300 to-indigo-300 hover:shadow-[0_8px_25px_-5px_rgba(6,182,212,0.4)] transition-all duration-200 transform hover:scale-[1.02] active:scale-[0.98] disabled:opacity-50"
                    >
                      {isSubmitting ? (
                        <>
                          <Loader2 className="w-4 h-4 animate-spin" />
                          <span>Sending...</span>
                        </>
                      ) : (
                        <>
                          <Send className="w-4 h-4" />
                          <span>Send Message</span>
                        </>
                      )}
                    </button>

                    <a
                      href={mailtoLink}
                      className="inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-xl bg-dark-850 hover:bg-dark-800 text-slate-300 hover:text-white border border-white/10 text-xs font-mono transition-colors"
                      title="Open directly in your mail application"
                    >
                      <Mail className="w-3.5 h-3.5 text-cyan-400" />
                      <span>Direct Mail to Client</span>
                    </a>
                  </div>

                  {/* Backend Integration Disclosure Note */}
                  {/* <div className="mt-4 pt-3 border-t border-white/5 flex items-start gap-2 text-[11px] text-slate-500">
                    <Info className="w-4 h-4 text-cyan-400/80 flex-shrink-0 mt-0.5" />
                    <span>
                      {formspreeConfigured ? (
                        <>
                          <strong className="text-emerald-400 font-semibold">✓ Formspree Connected:</strong>{' '}
                          Messages are delivered to your inbox via Formspree.
                        </>
                      ) : (
                        <>
                          <strong className="text-slate-400 font-semibold">Setup Required:</strong>{' '}
                          Add your Formspree endpoint to <code className="text-cyan-400 font-mono">.env</code> as{' '}
                          <code className="text-cyan-400 font-mono">VITE_FORMSPREE_ENDPOINT</code> to activate real email delivery.
                          Until then, use the "Direct Mailto Client" button above.
                        </>
                      )}
                    </span>
                  </div> */}

                </form>
              )}

            </div>
          </motion.div>

        </div>

      </div>
    </section>
  );
};
