import { useState, useEffect } from 'react';
import type { RegimeTrabalho, SalaryParams } from '../types';
import { MathInput } from './MathInput';
import { ArrowLeftIcon, ArrowRightIcon } from './NumeraBrand';

interface Props {
  data: SalaryParams;
  update: <K extends keyof SalaryParams>(k: K, v: SalaryParams[K]) => void;
  onNext: () => void;
  onBack: () => void;
}

const REGIMES: { value: RegimeTrabalho; label: string; desc: string }[] = [
  { value: 'clt', label: 'CLT', desc: 'INSS + FGTS + 13º + Férias + Rescisão' },
  { value: 'pj', label: 'Pessoa Jurídica', desc: 'Pró-labore + Distribuição de Lucros' },
  { value: 'servidor_federal', label: 'Servidor Federal', desc: 'RPPS Federal + 13º + Férias' },
  { value: 'servidor_estadual', label: 'Servidor Estadual', desc: 'RPPS Estadual + 13º + Férias' },
];

export function PeriodoStep({ data, update, onNext, onBack }: Props) {
  const regime = data.regime_trabalho || 'clt';
  const [inpcLabel, setInpcLabel] = useState<string | null>(null);

  useEffect(() => {
    fetch('https://servicodados.ibge.gov.br/api/v3/agregados/1736/periodos/last/variaveis/2265?localidades=N1[all]')
      .then(r => r.json())
      .then(json => {
        const serie = json?.[0]?.resultados?.[0]?.series?.[0]?.serie;
        if (!serie) return;
        const val = parseFloat(Object.values(serie)[0] as string);
        if (isNaN(val)) return;
        setInpcLabel(`INPC 12m: ${val.toFixed(2).replace('.', ',')}%`);
        if (data.aumento_percentual === 0) {
          update('aumento_percentual', val);
        }
      })
      .catch(() => {});
  }, []);

  return (
    <div className="wizard-step">
      <span className="label-ui tone-muted num wizard-eyebrow">Passo 1 de 7</span>
      <h2 className="wizard-heading">
        Quanto você ganha <strong>no papel hoje</strong>?
      </h2>
      <p className="wizard-lead">
        Selecione o regime e o valor bruto para projetarmos seu líquido real no ano.
      </p>

      {/* Regime de trabalho */}
      <div style={{ marginBottom: '1.5rem' }}>
        <span className="field-label">Regime de trabalho</span>
        <div className="grid-2">
          {REGIMES.map(r => {
            const active = regime === r.value;
            return (
              <button
                key={r.value}
                type="button"
                onClick={() => update('regime_trabalho', r.value)}
                aria-pressed={active}
                className={`option-card ${active ? 'option-card--active' : ''}`}
              >
                <div className="option-card-title">{r.label}</div>
                <div className="option-card-desc">{r.desc}</div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Salário base */}
      <div className="section-panel">
        <label htmlFor="salario_bruto" className="field-label">
          {regime === 'pj' ? 'Pró-labore Bruto Inicial (R$)' : 'Salário Bruto Inicial (R$)'}
        </label>
        <p className="field-help">
          {regime === 'pj'
            ? 'Valor mensal do pró-labore. Aceita contas como 8356.82 ou 1,3*8356.82.'
            : 'Valor bruto mensal conforme contrato. Aceita contas como 8356.82 ou 1,3*8356.82.'}
        </p>
        <MathInput
          id="salario_bruto"
          value={data.salario_bruto || 0}
          onChange={(val) => update('salario_bruto', val)}
          placeholder={regime === 'pj' ? 'Ex: 8356.82' : 'Ex: 8356.82 ou 1*8356.82'}
        />
      </div>

      {/* Data e horizonte */}
      <div className="section-panel grid-2">
        <div>
          <label htmlFor="data_inicio" className="field-label">Início da Projeção</label>
          <p className="field-help">
            Mês de partida do extrato.
          </p>
          <input
            id="data_inicio"
            type="date"
            className="input-field num"
            value={data.data_inicio && !isNaN(data.data_inicio.getTime()) ? data.data_inicio.toISOString().split('T')[0] : ''}
            onChange={(e) => update('data_inicio', new Date(e.target.value))}
          />
        </div>
        <div>
          <label htmlFor="meses_projecao" className="field-label">Meses a Projetar</label>
          <p className="field-help">
            Horizonte da projeção (padrão: <span className="num">12</span> meses).
          </p>
          <MathInput
            id="meses_projecao"
            value={data.meses_projecao}
            onChange={(val) => update('meses_projecao', val)}
            placeholder="Ex: 12"
          />
        </div>
      </div>

      {/* Previsão de aumento */}
      <div className="section-panel" style={{ marginBottom: 0 }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '0.5rem', marginBottom: '0.5rem' }}>
          <h3 className="section-title" style={{ margin: 0 }}>Reajuste Salarial</h3>
          {inpcLabel && (
            <span className="tag-pill tag-pill--positive num">
              {inpcLabel} · IBGE
            </span>
          )}
        </div>
        <p className="field-help">
          Se houver reajuste previsto, informe o percentual. Zerado, puxamos o INPC de 12 meses do IBGE.
        </p>
        <div className="grid-2">
          <div>
            <label htmlFor="aumento_percentual" className="field-label">Aumento (%)</label>
            <MathInput
              id="aumento_percentual"
              value={data.aumento_percentual}
              onChange={(val) => update('aumento_percentual', val)}
              placeholder="Ex: 5.06"
            />
          </div>
          <div>
            <label htmlFor="mes_aumento" className="field-label">Mês do Reajuste</label>
            <input
              id="mes_aumento"
              type="month"
              className="input-field num"
              value={data.mes_aumento && !isNaN(data.mes_aumento.getTime()) ? data.mes_aumento.toISOString().slice(0, 7) : ''}
              onChange={(e) => update('mes_aumento', e.target.value ? new Date(e.target.value + '-02T00:00:00') : null)}
            />
          </div>
        </div>
      </div>

      <div className="step-actions">
        <button type="button" className="btn-secondary" onClick={onBack}>
          <ArrowLeftIcon size={16} />
          <span>Voltar</span>
        </button>
        <button
          type="button"
          className="btn-primary"
          onClick={onNext}
          disabled={!data.salario_bruto}
        >
          <span>Configurar pagamento</span>
          <ArrowRightIcon size={16} />
        </button>
      </div>
    </div>
  );
}
