import { useEffect } from 'react';
import { CONTACT, EXPERIENCE_DETAILS, PROFILE, SKILLS } from '../data/portfolioData';
import { SparkleIcon } from './Icons';

export default function ResumeModal({ open, onClose, onContact }) {
  useEffect(() => {
    if (!open) return;
    const handleKey = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 backdrop-blur-sm p-4 sm:p-6"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
    >
      <div
        className="print-resume w-full max-w-3xl bg-[#0e0e0e] border border-[#262626] p-6 sm:p-8 max-h-[90vh] overflow-y-auto shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Action Bar */}
        <div className="no-print flex flex-wrap items-center justify-between gap-3 border-b border-[#222222] pb-4 mb-6">
          <div className="flex items-center gap-2 text-xs uppercase tracking-[0.18em] text-[#d91e24]">
            <SparkleIcon className="w-3 h-3" />
            <span>CURRICULUM VITAE · SIDHARTH SHARMA</span>
          </div>
          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={() => window.print()}
              className="text-xs uppercase tracking-[0.14em] bg-[#d91e24] hover:bg-[#b8161b] text-white px-3.5 py-1.5 transition-colors cursor-pointer"
            >
              PRINT / SAVE PDF
            </button>
            <button
              type="button"
              onClick={onClose}
              className="text-xs uppercase tracking-[0.14em] text-[#8f8f8f] hover:text-white border border-[#2a2a2a] hover:border-[#d91e24] px-3 py-1.5 transition-colors cursor-pointer"
            >
              CLOSE
            </button>
          </div>
        </div>

        {/* Printable Resume Content */}
        <div className="space-y-6">
          <div className="border-b border-[#242424] pb-5 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div>
              <h2 className="font-display text-4xl sm:text-5xl tracking-[0.03em] text-white print:text-black leading-none">
                {PROFILE.firstName} {PROFILE.lastName}
              </h2>
              <p className="text-xs sm:text-sm font-semibold uppercase tracking-[0.14em] text-[#d91e24] mt-1.5">
                {PROFILE.topRolePrimary} · {PROFILE.topRoleSecondary}
              </p>
            </div>
            <div className="text-[13px] text-[#aaaaaa] print:text-neutral-700 space-y-0.5 sm:text-right">
              <p>{CONTACT.email}</p>
              <p>{CONTACT.phone}</p>
              <p>github.com/sidharthsharma144</p>
              <p>India · Remote Worldwide</p>
            </div>
          </div>

          <div>
            <h3 className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#d91e24] mb-2">
              PROFILE SUMMARY
            </h3>
            <p className="text-[15px] leading-relaxed text-[#c4c4c4] print:text-neutral-800">
              {PROFILE.bio}
            </p>
          </div>

          <div>
            <h3 className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#d91e24] mb-3">
              EXPERIENCE &amp; FOCUS
            </h3>
            <div className="space-y-4">
              {EXPERIENCE_DETAILS.map((exp) => (
                <div key={exp.id} className="border border-[#202020] print:border-neutral-300 p-4">
                  <div className="flex flex-wrap items-center justify-between gap-2 mb-1.5">
                    <p className="text-sm font-semibold uppercase tracking-[0.05em] text-white print:text-black">
                      {exp.role}
                    </p>
                    <span className="text-[12px] font-medium text-[#d91e24] uppercase tracking-[0.12em]">
                      {exp.period}
                    </span>
                  </div>
                  <p className="text-[13.5px] text-[#a8a8a8] print:text-neutral-700 mb-2">
                    {exp.summary}
                  </p>
                  <ul className="space-y-1.5">
                    {exp.achievements.map((point) => (
                      <li
                        key={point}
                        className="text-[13px] sm:text-[13.5px] text-[#cccccc] print:text-neutral-800 flex items-start gap-2"
                      >
                        <span className="text-[#d91e24]">•</span>
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>

          <div>
            <h3 className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#d91e24] mb-3">
              TECHNICAL SKILLS
            </h3>
            <div className="flex flex-wrap gap-2">
              {SKILLS.map((skill) => (
                <span
                  key={skill}
                  className="text-[12px] uppercase tracking-[0.08em] border border-[#2a2a2a] print:border-neutral-400 px-3 py-1 text-[#d4d4d4] print:text-black"
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>

          <div className="no-print border-t border-[#222222] pt-4 flex justify-end">
            <button
              type="button"
              onClick={() => {
                onClose();
                onContact('Full-Time / Engineering Role');
              }}
              className="text-xs font-semibold uppercase tracking-[0.16em] text-[#d91e24] hover:text-white transition-colors cursor-pointer"
            >
              REACH OUT TO SIDHARTH →
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
