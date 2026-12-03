import type { SalaryParams } from '../types';
import { MathInput } from './MathInput';
import { ArrowLeftIcon, ArrowRightIcon, ChevronDownIcon, Switch } from './NumeraBrand';

interface Props {
  data: SalaryParams;
  update: <K extends keyof SalaryParams>(k: K, v: SalaryParams[K]) => void;
  onNext: () => void;
  onBack: () => void;
}

export function SalarioStep({ data, update, onNext, onBack }: Props) {
  return (
    <div className="wizard-step">
      <span className="label-ui tone-muted num wizard-eyebrow">Passo 2 de 7</span>
      <h2 className="wizard-heading">
        Quando o salário <strong>cai na conta</strong>?
      </h2>
      <p className="wizard-lead">
        Ajuste o dia do depósito para o extrato acompanhar o seu fluxo de caixa real.
      </p>

      <div className="section-panel">
        <label htmlFor="dia_pagamento" className="field-label">Data do Pagamento</label>
        <p className="field-help">
          Define o mês exato em que cada depósito entra no saldo.
        </p>
        <div className="select-wrap">
          <select
            id="dia_pagamento"
            className="input-field"
            value={data.dia_pagamento.toString()}
            onChange={(e) => update('dia_pagamento', e.target.value === 'ultimo' ? 'ultimo' : Number(e.target.value))}
          >
            <option value="ultimo">Último dia útil do mês</option>
            <option value="5">Quinto dia útil do mês seguinte</option>
          </select>
          <ChevronDownIcon size={16} className="select-chevron" />
        </div>
      </div>

      <div className="section-panel" style={{ marginBottom: data.tem_adiantamento ? '1.25rem' : 0 }}>
        <Switch
          id="tem_adiantamento"
          checked={data.tem_adiantamento}
          onChange={(checked) => update('tem_adiantamento', checked)}
          label="Recebo adiantamento salarial"
          description="Marque se parte do salário cai antecipadamente, geralmente na primeira quinzena."
        />
      </div>

      {data.tem_adiantamento && (
        <div className="section-panel section-panel--elevated grid-2 animate-card-reveal" style={{ marginBottom: 0 }}>
          <div>
            <label htmlFor="valor_adiantamento" className="field-label">Valor do Adiantamento (R$)</label>
            <p className="field-help">
              Aceita contas como 0.3*8356.82.
            </p>
            <MathInput
              id="valor_adiantamento"
              value={data.valor_adiantamento || 0}
              onChange={(val) => update('valor_adiantamento', val)}
              placeholder="0.3*8356.82 ou 2507.05"
            />
          </div>
          <div>
            <label htmlFor="dia_adiantamento" className="field-label">Dia do Adiantamento</label>
            <p className="field-help">
              Dia do mês em que o valor cai na conta.
            </p>
            <MathInput
              id="dia_adiantamento"
              value={data.dia_adiantamento || 0}
              onChange={(val) => update('dia_adiantamento', val)}
              placeholder="Ex: 15"
            />
          </div>
        </div>
      )}

      <div className="step-actions">
        <button type="button" className="btn-secondary" onClick={onBack}>
          <ArrowLeftIcon size={16} />
          <span>Voltar</span>
        </button>
        <button type="button" className="btn-primary" onClick={onNext}>
          <span>Definir férias</span>
          <ArrowRightIcon size={16} />
        </button>
      </div>
    </div>
  );
}
