export function SparkleIcon({ className = 'w-3.5 h-3.5' }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      className={className}
      aria-hidden="true"
    >
      <path d="M12 1.5C12.35 7.75 16.25 11.65 22.5 12C16.25 12.35 12.35 16.25 12 22.5C11.65 16.25 7.75 12.35 1.5 12C7.75 11.65 11.65 7.75 12 1.5Z" />
    </svg>
  );
}

export function GlobeBadgeIcon({ className = 'w-3.5 h-3.5' }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      className={className}
      aria-hidden="true"
    >
      <circle cx="12" cy="12" r="9.25" />
      <ellipse cx="12" cy="12" rx="4.2" ry="9.25" />
      <path d="M3.2 9.5h17.6M3.2 14.5h17.6" />
    </svg>
  );
}

export function LongArrowRight({ className = 'w-7 h-3' }) {
  return (
    <svg
      viewBox="0 0 36 12"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <path d="M1 6h33" />
      <path d="M29.5 1.75L34.25 6L29.5 10.25" />
    </svg>
  );
}

export function ShortArrowRight({ className = 'w-4 h-4' }) {
  return (
    <svg
      viewBox="0 0 20 20"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <path d="M3.5 10h13" />
      <path d="M12 5.5L16.5 10L12 14.5" />
    </svg>
  );
}

export function ArrowDownIcon({ className = 'w-3.5 h-3.5' }) {
  return (
    <svg
      viewBox="0 0 20 20"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <path d="M10 3.5v13" />
      <path d="M5.5 12L10 16.5L14.5 12" />
    </svg>
  );
}

export function GitHubIcon({ className = 'w-3.5 h-3.5' }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      className={className}
      aria-hidden="true"
    >
      <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0 1 12 6.844a9.59 9.59 0 0 1 2.504.337c1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.02 10.02 0 0 0 22 12.017C22 6.484 17.522 2 12 2Z" />
    </svg>
  );
}

export function ProcessIcon({ type, className = 'w-4 h-4' }) {
  switch (type) {
    case 'discover':
      return (
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinecap="round"
          strokeLinejoin="round"
          className={className}
          aria-hidden="true"
        >
          <circle cx="10.5" cy="10.5" r="6" />
          <path d="M15 15l5 5" />
        </svg>
      );
    case 'ideate':
      return (
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinecap="round"
          strokeLinejoin="round"
          className={className}
          aria-hidden="true"
        >
          <path d="M9 18h6" />
          <path d="M10 21h4" />
          <path d="M8.5 14.5c-1.3-1-2.2-2.6-2.2-4.4a5.7 5.7 0 1 1 11.4 0c0 1.8-.9 3.4-2.2 4.4-.5.4-.8 1-.8 1.5h-5.4c0-.5-.3-1.1-.8-1.5Z" />
        </svg>
      );
    case 'design':
      return (
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinecap="round"
          strokeLinejoin="round"
          className={className}
          aria-hidden="true"
        >
          <path d="M16.5 4.5l3 3L8.2 18.8l-3.7.7.7-3.7L16.5 4.5Z" />
          <path d="M14 7l3 3" />
        </svg>
      );
    case 'develop':
      return (
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinecap="round"
          strokeLinejoin="round"
          className={className}
          aria-hidden="true"
        >
          <path d="M8 8l-4 4 4 4" />
          <path d="M16 8l4 4-4 4" />
          <path d="M13.5 6l-3 12" />
        </svg>
      );
    case 'deliver':
      return (
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinecap="round"
          strokeLinejoin="round"
          className={className}
          aria-hidden="true"
        >
          <path d="M20.5 3.5L3.5 10.5l6.5 2.8 2.8 6.7 7.7-16.5Z" />
          <path d="M10 13.3l4.6-4.6" />
        </svg>
      );
    default:
      return null;
  }
}

export function ContactIcon({ type, className = 'w-4 h-4' }) {
  switch (type) {
    case 'email':
      return (
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
          className={className}
          aria-hidden="true"
        >
          <rect x="3.5" y="5.5" width="17" height="13" rx="1.8" />
          <path d="M4.5 7l7.5 5.8L19.5 7" />
        </svg>
      );
    case 'web':
      return <GlobeBadgeIcon className={className} />;
    case 'phone':
      return (
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
          className={className}
          aria-hidden="true"
        >
          <path d="M6.6 4.5h3l1.3 3.7-1.9 1.5a12.5 12.5 0 0 0 5.3 5.3l1.5-1.9 3.7 1.3v3a1.8 1.8 0 0 1-2 1.8C10.5 18.8 5.2 13.5 4.8 6.5a1.8 1.8 0 0 1 1.8-2Z" />
        </svg>
      );
    case 'location':
      return (
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
          className={className}
          aria-hidden="true"
        >
          <path d="M12 20.5s6-5.7 6-10.5a6 6 0 1 0-12 0c0 4.8 6 10.5 6 10.5Z" />
          <circle cx="12" cy="10" r="2.2" />
        </svg>
      );
    default:
      return null;
  }
}

export function SidharthSignature({ className = 'w-36' }) {
  return (
    <div className={`inline-flex flex-col select-none ${className}`} aria-label="Sidharth signature">
      <span className="font-script text-[36px] sm:text-[40px] leading-none text-current tracking-wide">
        Sidharth
      </span>
      <svg
        viewBox="0 0 150 12"
        fill="none"
        className="w-32 h-3 -mt-1 text-current opacity-85"
        aria-hidden="true"
      >
        <path
          d="M4 8.5C38 4.5 96 3 146 5.5"
          stroke="currentColor"
          strokeWidth="1.4"
          strokeLinecap="round"
        />
      </svg>
    </div>
  );
}
