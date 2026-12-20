// Malé ikony (obrys, 2 px) pro účet a pokrok. Barvu bere z textu (currentColor).
type P = { size?: number; className?: string };
const I = ({ size = 18, className, children }: P & { children: React.ReactNode }) => (
  <svg className={className} width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{children}</svg>
);
export const IcEye = (p: P) => <I {...p}><path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12z" /><circle cx="12" cy="12" r="3" /></I>;
export const IcLink = (p: P) => <I {...p}><path d="M10 13a5 5 0 0 0 7.1 0l3-3a5 5 0 0 0-7.1-7.1l-1.7 1.7" /><path d="M14 11a5 5 0 0 0-7.1 0l-3 3A5 5 0 0 0 11 21.1l1.7-1.7" /></I>;
export const IcInfo = (p: P) => <I {...p}><circle cx="12" cy="12" r="9" /><path d="M12 11v5M12 8h.01" /></I>;
export const IcLogout = (p: P) => <I {...p}><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" /><path d="M16 17l5-5-5-5M21 12H9" /></I>;
export const IcCheck = (p: P) => <I {...p}><path d="M5 12.5l4.5 4.5L19 7" /></I>;
export const IcLock = (p: P) => <I {...p}><rect x="5" y="11" width="14" height="10" rx="2" /><path d="M8 11V8a4 4 0 0 1 8 0v3" /></I>;
export const IcFlame = (p: P) => <I {...p}><path d="M12 3c1 3.5 5 5.5 5 10a5 5 0 0 1-10 0c0-2 1-3 2-4 .3 1.2 1 2 2 2 0-3-.5-5 1-8z" /></I>;
export const IcChart = (p: P) => <I {...p}><path d="M3 3v18h18" /><path d="M7 15l4-4 3 3 6-7" /></I>;
export const IcCheckCircle = (p: P) => <I {...p}><circle cx="12" cy="12" r="9" /><path d="M8 12.5l3 3 5-6" /></I>;
export const IcTarget = (p: P) => <I {...p}><circle cx="12" cy="12" r="9" /><circle cx="12" cy="12" r="5" /><circle cx="12" cy="12" r="1" /></I>;
export const IcMail = (p: P) => <I {...p}><rect x="3" y="5" width="18" height="14" rx="2" /><path d="M3 7l9 6 9-6" /></I>;
export const IcUser = (p: P) => <I {...p}><circle cx="12" cy="8" r="4" /><path d="M4 21c1.5-4.5 14.5-4.5 16 0" /></I>;
export const IcPlus = (p: P) => <I {...p}><path d="M12 5v14M5 12h14" /></I>;

/** Kulatý štítek s iniciálou (účet, dítě). */
export const Avatar = ({ name, size = 32, square = false, className = '' }: { name?: string; size?: number; square?: boolean; className?: string }) => (
  <span className={`ava${square ? ' sq' : ''} ${className}`} style={{ width: size, height: size, fontSize: Math.round(size * 0.42) }} aria-hidden="true">{(name || '?').trim().charAt(0).toUpperCase() || '?'}</span>
);
