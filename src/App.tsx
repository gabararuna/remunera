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

const STEP_LABELS = ['Período', 'Salário', 'Férias', 'Benefícios', 'Descontos', 'Rescisão'];

function getInitialTheme(): ThemeMode {
  if (typeof document !== 'undefined' && document.documentElement.classList.contains('light')) {
    return 'light';
  }
  return 'dark';
}

export default function App() {
  const { params, updateParam } = useSalaryForm();
  const [step, setStep] = useState(0);
  const [direction, setDirection] = useState<1 | -1>(1);
  const [isExitingWelcome, setIsExitingWelcome] = useState(false);
  const [theme, setTheme] = useState<ThemeMode>(getInitialTheme);

  const startFromWelcome = () => {
    if (isExitingWelcome) return;
    setDirection(1);
    setIsExitingWelcome(true);
    window.setTimeout(() => {
      setIsExitingWelcome(false);
      setStep(1);
    }, 220);
  };

  const nextStep = () => {
    setDirection(1);
    setStep(s => Math.min(s + 1, 7));
  };

  const prevStep = () => {
    setDirection(-1);
    setStep(s => Math.max(s - 1, 1));
  };

  const restart = () => {
    setDirection(-1);
    setIsExitingWelcome(false);
    setStep(0);
  };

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

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [step]);

  const toggleTheme = () => setTheme(t => (t === 'dark' ? 'light' : 'dark'));
  const stepLabel = step > 0 && step <= 6 ? STEP_LABELS[step - 1] : '';
  const slideClass = direction > 0 ? 'animate-slide-forward' : 'animate-slide-backward';

  return (
    <div className="app-root">
      <TopBar
        theme={theme}
        onToggleTheme={toggleTheme}
        onBrandClick={restart}
        step={step}
        totalSteps={6}
        stepLabel={stepLabel}
      />

      {step === 0 ? (
        <section className={`welcome-screen ${isExitingWelcome ? 'welcome-screen--exiting' : slideClass}`}>
          <div className="hero-grid-bg" aria-hidden="true" />

          <div className="welcome-content">
            <div className="welcome-mark-wrap">
              <NumeraMark size={52} animated interactive />
            </div>

            <p className="label-ui welcome-eyebrow">
              Calculadora de Remuneração
            </p>

            <h1 className="wordmark welcome-title">Remunera</h1>

            <p className="welcome-subtitle">
              Projete sua remuneração real — CLT, Pessoa Jurídica ou Servidor Público — com
              transparência de encargos, benefícios e rescisão.
            </p>

            <button
              type="button"
              onClick={startFromWelcome}
              className="btn-primary welcome-cta"
            >
              <span>Começar</span>
              <ArrowRightIcon size={16} />
            </button>
          </div>
        </section>
      ) : (
        <div key={step} className={`app-shell ${step === 7 ? 'app-shell--dashboard' : 'app-shell--wizard'} ${slideClass}`}>
          <header className="app-header animate-rise">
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
          </header>

          <main className="animate-rise-delay">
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

      <footer className="numera-footer">
        <div className="numera-footer-inner">
          <span>Remunera · Por Numera</span>
          <a
            href="https://gruponumera.com"
            target="_blank"
            rel="noopener noreferrer"
            className="numera-footer-domain"
          >
            gruponumera.com
          </a>
        </div>
      </footer>
    </div>
  );
}
