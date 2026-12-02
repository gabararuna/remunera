import type { ReactNode } from 'react';

const ORIGIN_NE =
  'M 34.52 11.78 Q 34.80 11.50 35.20 11.50 L 52.10 11.50 Q 52.50 11.50 52.50 11.90 L 52.50 28.80 Q 52.50 29.20 52.22 29.48 L 42.08 39.62 Q 41.80 39.90 41.80 39.50 L 41.80 22.60 Q 41.80 22.20 41.40 22.20 L 24.50 22.20 Q 24.10 22.20 24.38 21.92 Z';
const ORIGIN_SW =
  'M 29.48 52.22 Q 29.20 52.50 28.80 52.50 L 11.90 52.50 Q 11.50 52.50 11.50 52.10 L 11.50 35.20 Q 11.50 34.80 11.78 34.52 L 21.92 24.38 Q 22.20 24.10 22.20 24.50 L 22.20 41.40 Q 22.20 41.80 22.60 41.80 L 39.50 41.80 Q 39.90 41.80 39.62 42.08 Z';

export function NumeraMark({
  size = 24,
  animated = false,
  interactive = false,
  className = '',
}: {
  size?: number;
  animated?: boolean;
  interactive?: boolean;
  className?: string;
}) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 64 64"
      fill="none"
      className={`${interactive ? 'numera-mark-interactive ' : ''}${className}`.trim()}
      aria-hidden="true"
    >
      <path
        d={ORIGIN_NE}
        fill="currentColor"
        className={animated ? 'numera-mark-ne' : undefined}
      />
      <path
        d={ORIGIN_SW}
        fill="currentColor"
        className={animated ? 'numera-mark-sw' : undefined}
      />
    </svg>
  );
}

export function SunIcon({ size = 14 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <circle cx="12" cy="12" r="4" />
      <path d="M12 2v2m0 16v2M4.93 4.93l1.41 1.41m11.32 11.32 1.41 1.41M2 12h2m16 0h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41" />
    </svg>
  );
}

export function MoonIcon({ size = 14 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z" />
    </svg>
  );
}

export function ArrowRightIcon({ size = 16 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M5 12h14m-6-6 6 6-6 6" />
    </svg>
  );
}

export function ArrowLeftIcon({ size = 16 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M19 12H5m6 6-6-6 6-6" />
    </svg>
  );
}

export function PlusIcon({ size = 16 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M12 5v14M5 12h14" />
    </svg>
  );
}

export function TrashIcon({ size = 18 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M3 6h18m-2 0v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" />
      <line x1="10" y1="11" x2="10" y2="17" />
      <line x1="14" y1="11" x2="14" y2="17" />
    </svg>
  );
}

export function AlertIcon({ size = 18 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3Z" />
      <path d="M12 9v4m0 4h.01" />
    </svg>
  );
}

export function InfoIcon({ size = 18 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <circle cx="12" cy="12" r="10" />
      <path d="M12 16v-4m0-4h.01" />
    </svg>
  );
}

export function ShieldCheckIcon({ size = 18 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10Z" />
      <path d="m9 12 2 2 4-4" />
    </svg>
  );
}

export type ThemeMode = 'dark' | 'light';

export function TopBar({
  theme,
  onToggleTheme,
  onBrandClick,
  step = 0,
  totalSteps = 6,
  stepLabel = '',
}: {
  theme: ThemeMode;
  onToggleTheme: () => void;
  onBrandClick?: () => void;
  step?: number;
  totalSteps?: number;
  stepLabel?: string;
}) {
  const nextLabel = theme === 'light' ? 'Ônix' : 'Algodão';
  const ariaLabel = theme === 'light' ? 'Mudar para tema Ônix (escuro)' : 'Mudar para tema Algodão Cru (claro)';
  const showSteps = step > 0 && step <= totalSteps;

  return (
    <header className="topbar glass-bar">
      <div className="topbar-inner">
        <div className="topbar-left">
          <button
            type="button"
            onClick={onBrandClick}
            disabled={step === 0}
            className={`topbar-brand ${step === 0 ? 'topbar-brand--static' : ''}`}
            aria-label="Remunera — Ir para o início"
          >
            <NumeraMark size={22} />
            <span className="wordmark topbar-brand-text">Remunera</span>
          </button>

          <span className="topbar-divider" aria-hidden="true" />

          <a
            href="https://gruponumera.com"
            target="_blank"
            rel="noopener noreferrer"
            className="topbar-endorsement"
          >
            Por Numera
          </a>
        </div>

        {showSteps && (
          <div className="topbar-steps-desktop" aria-label={`Etapa ${step} de ${totalSteps}`}>
            <div className="topbar-step-bars">
              {Array.from({ length: totalSteps }, (_, idx) => {
                const n = idx + 1;
                const cls =
                  n < step
                    ? 'topbar-step-bar topbar-step-bar--done'
                    : n === step
                    ? 'topbar-step-bar topbar-step-bar--active'
                    : 'topbar-step-bar';
                return <span key={n} className={cls} />;
              })}
            </div>
            {stepLabel && <span className="label-ui tone-muted">{stepLabel}</span>}
          </div>
        )}

        <button
          type="button"
          onClick={onToggleTheme}
          aria-label={ariaLabel}
          title={ariaLabel}
          className="theme-toggle-btn"
        >
          {theme === 'light' ? <MoonIcon size={14} /> : <SunIcon size={14} />}
          <span>{nextLabel}</span>
        </button>
      </div>

      {showSteps && (
        <div className="topbar-steps-mobile">
          <div className="topbar-step-bars">
            {Array.from({ length: totalSteps }, (_, idx) => {
              const n = idx + 1;
              const cls =
                n < step
                  ? 'topbar-step-bar topbar-step-bar--done'
                  : n === step
                  ? 'topbar-step-bar topbar-step-bar--active'
                  : 'topbar-step-bar';
              return <span key={n} className={cls} />;
            })}
          </div>
          {stepLabel && <span className="label-ui tone-muted">{stepLabel}</span>}
        </div>
      )}
    </header>
  );
}

export function Switch({
  id,
  checked,
  onChange,
  label,
  description,
}: {
  id: string;
  checked: boolean;
  onChange: (next: boolean) => void;
  label: ReactNode;
  description?: ReactNode;
}) {
  return (
    <div
      className="numera-switch-row"
      onClick={() => onChange(!checked)}
    >
      <div className="numera-switch-copy">
        <label
          htmlFor={id}
          className="numera-switch-label"
          style={{ cursor: 'pointer' }}
          onClick={(e) => e.stopPropagation()}
        >
          {label}
        </label>
        {description && <p className="numera-switch-desc">{description}</p>}
      </div>

      <button
        id={id}
        type="button"
        role="switch"
        aria-checked={checked}
        onClick={(e) => {
          e.stopPropagation();
          onChange(!checked);
        }}
        className="numera-switch-btn"
      >
        <span className="numera-switch-track" aria-hidden="true">
          <span className="numera-switch-thumb" />
        </span>
      </button>
    </div>
  );
}
