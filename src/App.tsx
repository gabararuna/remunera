import { useEffect, useState } from 'react';
import './App.css';
import { useSalaryForm } from './hooks/useSalaryForm';
import { PeriodoStep } from './components/PeriodoStep';
import { SalarioStep } from './components/SalarioStep';
import { FeriasStep } from './components/FeriasStep';
import { BeneficiosStep } from './components/BeneficiosStep';
import { DescontosStep } from './components/DescontosStep';
import { DemissaoStep } from './components/DemissaoStep';
import { ResultsDashboard } from './components/ResultsDashboard';
import {
  ArrowRightIcon,
  NumeraMark,
  TopBar,
  type ThemeMode,
} from './components/NumeraBrand';

function getInitialTheme(): ThemeMode {
  if (typeof document !== 'undefined' && document.documentElement.classList.contains('light')) {
    return 'light';
  }
  return 'dark';
}

export default function App() {
  const { params, updateParam } = useSalaryForm();
  const [step, setStep] = useState(0);
  const [theme, setTheme] = useState<ThemeMode>(getInitialTheme);

  const nextStep = () => setStep(s => Math.min(s + 1, 7));
  const prevStep = () => setStep(s => Math.max(s - 1, 1));
  const restart = () => setStep(0);

  useEffect(() => {
    const root = document.documentElement;
    root.classList.remove('light', 'dark');
    root.classList.add(theme);
    root.setAttribute('data-theme', theme);
    try {
      localStorage.setItem('numera-theme', theme);
    } catch {
      // ignore storage errors
    }
    const meta = document.querySelector('meta[name="theme-color"]');
    if (meta) {
      meta.setAttribute('content', theme === 'light' ? '#F4F3EF' : '#0A0A09');
    }
  }, [theme]);

  const toggleTheme = () => setTheme(t => (t === 'dark' ? 'light' : 'dark'));

  return (
    <div className="app-root">
      <TopBar theme={theme} onToggleTheme={toggleTheme} onBrandClick={restart} />

      {step === 0 ? (
        <main className="welcome-screen hero-grid-bg">
          <div className="welcome-bg-vignette" aria-hidden="true" />

          <div className="welcome-content animate-step-enter">
            <div className="welcome-mark-wrap glass-2">
              <NumeraMark size={36} animated />
            </div>

            <span className="label-ui welcome-eyebrow">
              Ecossistema Numera · Projeção Financeira
            </span>

            <h1 className="wordmark welcome-title">Remunera</h1>

            <p className="welcome-subtitle">
              Projete sua remuneração real — CLT, Pessoa Jurídica ou Servidor Público — com transparência de encargos, benefícios e rescisão.
            </p>

            <button
              type="button"
              onClick={nextStep}
              className="btn-primary welcome-cta"
            >
              <span>Iniciar Simulação</span>
              <ArrowRightIcon size={16} />
            </button>

            <div className="welcome-pillars" aria-label="Recursos inclusos">
              <span className="welcome-pillar">CLT · PJ · RPPS</span>
              <span className="welcome-pillar">INSS · IRRF · FGTS</span>
              <span className="welcome-pillar">Timeline & Rescisão</span>
            </div>
          </div>
        </main>
      ) : (
        <div className={`app-shell ${step === 7 ? 'app-shell--dashboard' : 'app-shell--wizard'}`}>
          <header className="app-header animate-step-enter">
            <div className="app-header-top">
              <div>
                <h1 className="app-header-title">
                  {step === 7 ? 'Resultado da Projeção' : 'Configuração da Remuneração'}
                </h1>
                <p className="app-header-subtitle">
                  {step === 7
                    ? 'Visão consolidada do fluxo líquido, benefícios e encargos do período.'
                    : 'Preencha suas premissas passo a passo para projetar sua remuneração real.'}
                </p>
              </div>
              {step < 7 && (
                <span className="label-ui tone-muted num">
                  Passo {step} de 6
                </span>
              )}
            </div>

            {step < 7 && (
              <div className="step-progress-wrap" aria-label={`Progresso: passo ${step} de 6`}>
                <div className="step-progress-track">
                  {[1, 2, 3, 4, 5, 6].map(s => {
                    const cls =
                      s < step
                        ? 'step-progress-segment step-progress-segment--done'
                        : s === step
                        ? 'step-progress-segment step-progress-segment--active'
                        : 'step-progress-segment';
                    return <div key={s} className={cls} />;
                  })}
                </div>
              </div>
            )}
          </header>

          <main>
            {step === 1 && <PeriodoStep data={params} update={updateParam} onNext={nextStep} />}
            {step === 2 && <SalarioStep data={params} update={updateParam} onNext={nextStep} onBack={prevStep} />}
            {step === 3 && <FeriasStep data={params} update={updateParam} onNext={nextStep} onBack={prevStep} />}
            {step === 4 && <BeneficiosStep data={params} update={updateParam} onNext={nextStep} onBack={prevStep} />}
            {step === 5 && <DescontosStep data={params} update={updateParam} onNext={nextStep} onBack={prevStep} />}
            {step === 6 && <DemissaoStep data={params} update={updateParam} onNext={nextStep} onBack={prevStep} />}
            {step === 7 && <ResultsDashboard data={params} onRestart={restart} />}
          </main>
        </div>
      )}
    </div>
  );
}
