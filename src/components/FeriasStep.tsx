import type { SalaryParams } from '../types';
import { MathInput } from './MathInput';
import {
  AlertIcon,
  ArrowLeftIcon,
  ArrowRightIcon,
  PlusIcon,
  Switch,
  TrashIcon,
} from './NumeraBrand';

interface Props {
  data: SalaryParams;
  update: <K extends keyof SalaryParams>(k: K, v: SalaryParams[K]) => void;
  onNext: () => void;
  onBack: () => void;
}

export function FeriasStep({ data, update, onNext, onBack }: Props) {
  const isPJ = data.regime_trabalho === 'pj';

  const handleAddFerias = () => {
    update('ferias', [...data.ferias, { inicio: new Date(), dias: 0 }]);
  };

  const updateFerias = (index: number, key: 'inicio' | 'dias', value: string | number) => {
    const newFerias = [...data.ferias];
    if (key === 'inicio') {
      newFerias[index] = { ...newFerias[index], inicio: new Date(value as string) };
    } else {
      newFerias[index] = { ...newFerias[index], dias: value as number };
    }
    update('ferias', newFerias);
  };

  const removeFerias = (index: number) => {
    update('ferias', data.ferias.filter((_, i) => i !== index));
  };

  const totalDiasProgramados = data.ferias.reduce((acc, f) => acc + (f.dias || 0), 0);
  const diasAbono = data.vender_abono ? (data.dias_abono || 0) : 0;
  const diasNecessarios = 30 - diasAbono;
  const showWarning = totalDiasProgramados !== diasNecessarios && data.ferias.length > 0;

  return (
    <div className="wizard-step">
      <span className="label-ui tone-muted num wizard-eyebrow">Passo 3 de 7</span>
      <h2 className="wizard-heading">
        {isPJ ? <>Quando pretende fazer <strong>recesso</strong>?</> : <>Como serão as suas <strong>férias</strong>?</>}
      </h2>
      <p className="wizard-lead">
        {isPJ
          ? 'Registre períodos de pausa para acompanhar os dias sem trabalho.'
          : 'Informe se vai vender dias e quando pretende descansar para calcularmos o 1/3 constitucional.'}
      </p>

      {isPJ && (
        <div className="callout callout--warning">
          <AlertIcon size={18} />
          <div>
            <span className="callout-title">PJ não possui férias remuneradas por lei.</span>
            Os períodos informados abaixo <em>não</em> geram receita de férias na projeção, apenas registram quando você não trabalhará. O pró-labore continuará sendo calculado normalmente.
          </div>
        </div>
      )}

      <div className="section-panel">
        <Switch
          id="vender_abono"
          checked={data.vender_abono}
          onChange={(checked) => update('vender_abono', checked)}
          label="Vender parte das férias (abono pecuniário)"
          description="Converta parte dos dias de descanso em abono pago junto ao primeiro período."
        />

        {data.vender_abono && (
          <div className="animate-card-reveal" style={{ marginTop: '1.15rem', maxWidth: '280px' }}>
            <label htmlFor="dias_abono" className="field-label">Quantos dias deseja vender?</label>
            <MathInput
              id="dias_abono"
              value={data.dias_abono || 0}
              onChange={(val) => update('dias_abono', val)}
              placeholder="Ex: 10"
            />
          </div>
        )}
      </div>

      <div style={{ marginBottom: '1.5rem' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '1rem', flexWrap: 'wrap', marginBottom: '1rem' }}>
          <h3 className="section-title" style={{ margin: 0 }}>Períodos Programados</h3>
          <button
            type="button"
            onClick={handleAddFerias}
            className="btn-secondary btn-sm"
          >
            <PlusIcon size={15} />
            <span>Adicionar Período</span>
          </button>
        </div>

        {data.ferias.length === 0 && (
          <p className="field-help" style={{ marginBottom: 0 }}>
            Sem férias programadas. Adicione um período para incluir o adicional de 1/3 no extrato.
          </p>
        )}

        {data.ferias.map((f, i) => (
          <div key={i} className="vacation-row animate-card-reveal">
            <div style={{ flex: 1 }}>
              <label htmlFor={`ferias_inicio_${i}`} className="field-label">Data Inicial</label>
              <input
                id={`ferias_inicio_${i}`}
                type="date"
                className="input-field num"
                value={f.inicio ? (isNaN(f.inicio.getTime()) ? '' : f.inicio.toISOString().split('T')[0]) : ''}
                onChange={(e) => updateFerias(i, 'inicio', e.target.value)}
              />
            </div>
            <div style={{ flex: 1 }}>
              <label htmlFor={`ferias_dias_${i}`} className="field-label">Duração (Dias)</label>
              <MathInput
                id={`ferias_dias_${i}`}
                value={f.dias || 0}
                onChange={(val) => updateFerias(i, 'dias', val)}
              />
            </div>
            <button
              type="button"
              onClick={() => removeFerias(i)}
              className="btn-danger-icon"
              aria-label={`Remover período ${i + 1}`}
              title="Remover período"
            >
              <TrashIcon size={18} />
            </button>
          </div>
        ))}
      </div>

      {showWarning && (
        <div className="callout callout--negative animate-card-reveal">
          <AlertIcon size={18} />
          <div>
            <span className="callout-title">Atenção na soma de dias</span>
            Você programou <strong className="num">{totalDiasProgramados} dias</strong>, mas deveria programar{' '}
            <strong className="num">{diasNecessarios} dias</strong> para fechar os <span className="num">30</span> dias da regra
            (considerando <span className="num">{diasAbono}</span> dias de abono).
          </div>
        </div>
      )}

      <div className="step-actions">
        <button type="button" className="btn-secondary" onClick={onBack}>
          <ArrowLeftIcon size={16} />
          <span>Voltar</span>
        </button>
        <button type="button" className="btn-primary" onClick={onNext}>
          <span>Incluir benefícios</span>
          <ArrowRightIcon size={16} />
        </button>
      </div>
    </div>
  );
}
