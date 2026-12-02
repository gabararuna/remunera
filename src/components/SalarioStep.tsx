import type { SalaryParams } from '../types';
import { MathInput } from './MathInput';
import { ArrowLeftIcon, ArrowRightIcon, Switch } from './NumeraBrand';

interface Props {
  data: SalaryParams;
  update: <K extends keyof SalaryParams>(k: K, v: SalaryParams[K]) => void;
  onNext: () => void;
  onBack: () => void;
}

export function SalarioStep({ data, update, onNext, onBack }: Props) {
  return (
    <div className="glass-card animate-step-enter">
      <span className="label-ui tone-muted num">Passo 02 · Pagamento</span>
      <h2 className="step-heading">Regras de Pagamento</h2>
      <p className="step-lead">
        Informe quando você recebe e se há adiantamento salarial. Essas datas determinam o fluxo de caixa projetado mês a mês.
      </p>

      <div style={{ marginBottom: '1.5rem' }}>
        <label htmlFor="dia_pagamento" className="field-label">Quando você recebe o salário?</label>
        <p className="field-help">
          A data de crédito afeta o saldo projetado em cada mês da visualização.
        </p>
        <select
          id="dia_pagamento"
          className="input-field"
          value={data.dia_pagamento.toString()}
          onChange={(e) => update('dia_pagamento', e.target.value === 'ultimo' ? 'ultimo' : Number(e.target.value))}
        >
          <option value="ultimo">Último dia útil do mês</option>
          <option value="5">Quinto dia útil do mês seguinte</option>
        </select>
      </div>

      <div className="section-panel">
        <Switch
          id="tem_adiantamento"
          checked={data.tem_adiantamento}
          onChange={(checked) => update('tem_adiantamento', checked)}
          label="Recebo adiantamento salarial"
          description="Marque se a empresa paga uma parte do salário antecipadamente, geralmente na primeira quinzena."
        />
      </div>

      {data.tem_adiantamento && (
        <div className="section-panel section-panel--elevated grid-2 animate-card-reveal">
          <div>
            <label htmlFor="valor_adiantamento" className="field-label">Valor do Adiantamento (R$)</label>
            <p className="field-help">
              Valor em reais. Suporta expressões matemáticas.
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
              Dia do mês em que o valor é creditado na conta.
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
          <span>Próximo Passo</span>
          <ArrowRightIcon size={16} />
        </button>
      </div>
    </div>
  );
}
