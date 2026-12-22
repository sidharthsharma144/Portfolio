import { useEffect, useState } from 'react';
import { CONTACT } from '../data/portfolioData';
import { ContactIcon, ShortArrowRight, SparkleIcon } from './Icons';

const TOPICS = [
  'Full-Time Role',
  'Software Development',
  'SDET / QA Automation',
  'System Engineering',
];

function resolveInitialTopic(initialTopic) {
  if (!initialTopic) return TOPICS[0];
  const matched = TOPICS.find((t) =>
    initialTopic.toLowerCase().includes(t.split(' ≥')[0].toLowerCase())
  );
  return matched || TOPICS[0];
}

function resolveInitialScope(initialTopic) {
  if (!initialTopic) return '';
  const matched = TOPICS.find((t) =>
    initialTopic.toLowerCase().includes(t.split(' ')[0].toLowerCase())
  );
  return matched ? '' : `Interested in discussing ${initialTopic}.`;
}

export default function InquiryModal({ initialTopic = '', onClose }) {
  const [copiedKey, setCopiedKey] = useState(null);
  const [submitted, setSubmitted] = useState(false);
  const [topic, setTopic] = useState(() => resolveInitialTopic(initialTopic));
  const [formData, setFormData] = useState(() => ({
    name: '',
    email: '',
    scope: resolveInitialScope(initialTopic),
  }));

  useEffect(() => {
    const handleKey = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [onClose]);

  const formattedMessage = `Name: ${formData.name || '—'}\nEmail: ${formData.email || '—'}\nTopic: ${topic}\n\nDetails:\n${formData.scope || '—'}`;

  const mailtoHref = `mailto:${CONTACT.email}?subject=${encodeURIComponent(
    `[Portfolio Inquiry] ${topic} — ${formData.name || 'New Contact'}`
  )}&body=${encodeURIComponent(formattedMessage)}`;

  const copyText = async (key, text) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedKey(key);
      setTimeout(() => setCopiedKey(null), 2000);
    } catch {
      setCopiedKey(null);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
    window.location.href = mailtoHref;
  };

  return (
    <div
      className="no-print fixed inset-0 z-50 flex items-center justify-center bg-black/85 backdrop-blur-sm p-4"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="inquiry-modal-title"
    >
      <div
        className="relative w-full max-w-[540px] bg-[#0c0c0c] border border-[#262626] p-6 sm:p-8 shadow-2xl max-h-[90vh] overflow-y-auto"
        style={{
          backgroundImage:
            'radial-gradient(circle at 92% 4%, rgba(217, 30, 36, 0.14) 0%, transparent 48%)',
        }}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Modal Header */}
        <div className="flex items-center justify-between border-b border-[#1f1f1f] pb-4 mb-6">
          <div className="flex items-center gap-2 text-[11px] font-medium uppercase tracking-[0.18em] text-[#d91e24]">
            <SparkleIcon className="w-3 h-3" />
            <span>CONNECT WITH SIDHARTH</span>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="inline-flex items-center gap-1.5 text-[10px] uppercase tracking-[0.16em] text-[#9b9b9b] hover:text-white border border-[#2a2a2a] hover:border-white/50 px-3 py-1.5 transition-colors cursor-pointer focus:outline-none focus-visible:ring-1 focus-visible:ring-[#d91e24]"
          >
            <span>CLOSE</span>
            <span className="text-[#5e5e5e]">· ESC</span>
          </button>
        </div>

        {/* Title & Direct Contact Pills */}
        <div className="mb-6">
          <h3
            id="inquiry-modal-title"
            className="font-display text-[32px] sm:text-[36px] uppercase tracking-[0.03em] leading-none text-white"
          >
            LET&apos;S BUILD RELIABLE SYSTEMS
          </h3>
          <p className="text-[13.5px] sm:text-[14.5px] text-[#a3a3a3] mt-2 leading-relaxed">
            Send a project or hiring brief below, or copy Sidharth&apos;s direct contact details.
          </p>

          <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-2.5">
            <button
              type="button"
              onClick={() => copyText('email', CONTACT.email)}
              className="group flex items-center justify-between gap-2 px-3 py-2 border border-[#242424] hover:border-[#404040] bg-[#111111] text-left transition-colors cursor-pointer focus:outline-none focus-visible:ring-1 focus-visible:ring-[#d91e24]"
            >
              <span className="flex items-center gap-2 min-w-0 text-[12px] text-[#d4d4d4] group-hover:text-white">
                <ContactIcon type="email" className="w-3.5 h-3.5 text-[#d91e24] shrink-0" />
                <span className="truncate">{CONTACT.email}</span>
              </span>
              <span className="text-[10px] uppercase tracking-[0.14em] text-[#8a8a8a] group-hover:text-[#d91e24] shrink-0">
                {copiedKey === 'email' ? 'COPIED ✓' : 'COPY'}
              </span>
            </button>

            <button
              type="button"
              onClick={() => copyText('phone', CONTACT.phone)}
              className="group flex items-center justify-between gap-2 px-3 py-2 border border-[#242424] hover:border-[#404040] bg-[#111111] text-left transition-colors cursor-pointer focus:outline-none focus-visible:ring-1 focus-visible:ring-[#d91e24]"
            >
              <span className="flex items-center gap-2 min-w-0 text-[12px] text-[#d4d4d4] group-hover:text-white">
                <ContactIcon type="phone" className="w-3.5 h-3.5 text-[#d91e24] shrink-0" />
                <span className="truncate">{CONTACT.phone}</span>
              </span>
              <span className="text-[10px] uppercase tracking-[0.14em] text-[#8a8a8a] group-hover:text-[#d91e24] shrink-0">
                {copiedKey === 'phone' ? 'COPIED ✓' : 'COPY'}
              </span>
            </button>
          </div>
        </div>

        {submitted ? (
          <div className="space-y-4 border border-[#d91e24]/45 bg-[#121212] p-5">
            <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-emerald-400">
              <span>EMAIL DRAFT PREPARED ✓</span>
            </div>
            <p className="text-xs leading-relaxed text-[#b5b5b5]">
              Your email client should open pre-addressed to{' '}
              <span className="text-white">{CONTACT.email}</span>. If it did not launch automatically, use either option below.
            </p>
            <div className="flex flex-wrap gap-3 pt-1">
              <a
                href={mailtoHref}
                className="inline-flex items-center gap-2 bg-[#d91e24] hover:bg-[#b8161b] text-white text-[11px] font-semibold uppercase tracking-[0.14em] px-4 py-2.5 transition-colors"
              >
                OPEN EMAIL APP
              </a>
              <button
                type="button"
                onClick={() => copyText('brief', formattedMessage)}
                className="inline-flex items-center gap-2 border border-[#333] hover:border-white text-[11px] uppercase tracking-[0.14em] text-[#e0e0e0] px-4 py-2.5 transition-colors cursor-pointer"
              >
                {copiedKey === 'brief' ? 'BRIEF COPIED ✓' : 'COPY BRIEF'}
              </button>
              <button
                type="button"
                onClick={() => {
                  setSubmitted(false);
                  setFormData({ name: '', email: '', scope: '' });
                }}
                className="text-[11px] uppercase tracking-[0.14em] text-[#888] hover:text-white px-2 py-2 cursor-pointer"
              >
                EDIT BRIEF
              </button>
            </div>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4">
            {/* Inquiry Type Radio Grid */}
            <div>
              <label className="block text-[10px] font-semibold uppercase tracking-[0.16em] text-[#8a8a8a] mb-2">
                INQUIRY TYPE
              </label>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {TOPICS.map((item) => {
                  const selected = topic === item;
                  return (
                    <button
                      key={item}
                      type="button"
                      onClick={() => setTopic(item)}
                      className={`px-3.5 py-2.5 text-left text-[12px] uppercase tracking-[0.09em] border flex items-center gap-2.5 transition-all cursor-pointer focus:outline-none focus-visible:ring-1 focus-visible:ring-[#d91e24] ${
                        selected
                          ? 'border-[#d91e24] bg-[#1b090a] text-white'
                          : 'border-[#252525] bg-[#121212] text-[#a0a0a0] hover:border-[#3e3e3e] hover:text-white'
                      }`}
                    >
                      <span
                        className={`w-3 h-3 rounded-full border flex items-center justify-center shrink-0 ${
                          selected ? 'border-[#d91e24]' : 'border-[#444]'
                        }`}
                      >
                        {selected && <span className="w-1.5 h-1.5 rounded-full bg-[#d91e24]" />}
                      </span>
                      <span className="truncate">{item}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Name + Email 2-Column Row */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              <div>
                <label className="block text-[10px] font-semibold uppercase tracking-[0.16em] text-[#8a8a8a] mb-1.5">
                  YOUR NAME <span className="text-[#d91e24]">*</span>
                </label>
                <input
                  type="text"
                  required
                  value={formData.name}
                  onChange={(e) => setFormData((prev) => ({ ...prev, name: e.target.value }))}
                  placeholder="Recruiter / Client Name"
                  className="w-full bg-[#121212] border border-[#282828] hover:border-[#3d3d3d] focus:border-[#d91e24] outline-none px-3.5 py-2.5 text-[14px] text-white placeholder:text-[#666] transition-colors"
                />
              </div>

              <div>
                <label className="block text-[10px] font-semibold uppercase tracking-[0.16em] text-[#8a8a8a] mb-1.5">
                  EMAIL ADDRESS <span className="text-[#d91e24]">*</span>
                </label>
                <input
                  type="email"
                  required
                  value={formData.email}
                  onChange={(e) => setFormData((prev) => ({ ...prev, email: e.target.value }))}
                  placeholder="you@company.com"
                  className="w-full bg-[#121212] border border-[#282828] hover:border-[#3d3d3d] focus:border-[#d91e24] outline-none px-3.5 py-2.5 text-[14px] text-white placeholder:text-[#666] transition-colors"
                />
              </div>
            </div>

            {/* Details Textarea */}
            <div>
              <label className="block text-[10px] font-semibold uppercase tracking-[0.16em] text-[#8a8a8a] mb-1.5">
                ROLE OR PROJECT DETAILS <span className="text-[#d91e24]">*</span>
              </label>
              <textarea
                rows={3}
                required
                value={formData.scope}
                onChange={(e) => setFormData((prev) => ({ ...prev, scope: e.target.value }))}
                placeholder="Full-stack web build, SDET automation framework, or System Engineer role..."
                className="w-full bg-[#121212] border border-[#282828] hover:border-[#3d3d3d] focus:border-[#d91e24] outline-none px-3.5 py-2.5 text-[14px] text-white placeholder:text-[#666] transition-colors resize-none"
              />
            </div>

            {/* Action Row */}
            <div className="pt-1 flex flex-col sm:flex-row gap-2.5">
              <button
                type="submit"
                className="flex-1 inline-flex items-center justify-center gap-2 bg-[#d91e24] hover:bg-[#b8161b] text-white text-[11px] font-semibold uppercase tracking-[0.16em] py-3 transition-colors cursor-pointer focus:outline-none focus-visible:ring-1 focus-visible:ring-white"
              >
                <span>CONTINUE TO EMAIL BRIEF</span>
                <ShortArrowRight className="w-4 h-4" />
              </button>

              <button
                type="button"
                onClick={() => copyText('brief-inline', formattedMessage)}
                className="px-4 py-3 border border-[#2c2c2c] hover:border-white text-[11px] font-semibold uppercase tracking-[0.15em] text-[#cfcfcf] hover:text-white transition-colors cursor-pointer focus:outline-none focus-visible:ring-1 focus-visible:ring-[#d91e24]"
              >
                {copiedKey === 'brief-inline' ? 'COPIED ✓' : 'COPY BRIEF'}
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
