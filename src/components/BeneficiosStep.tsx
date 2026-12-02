import type { SalaryParams } from '../types';
import { MathInput } from './MathInput';
import { ArrowLeftIcon, ArrowRightIcon } from './NumeraBrand';

interface Props {
  data: SalaryParams;
  update: <K extends keyof SalaryParams>(k: K, v: SalaryParams[K]) => void;
  onNext: () => void;
  onBack: () => void;
}

export function BeneficiosStep({ data, update, onNext, onBack }: Props) {
  const isPJ = data.regime_trabalho === 'pj';
  const isServidor = data.regime_trabalho === 'servidor_federal' || data.regime_trabalho === 'servidor_estadual';

  const plrLabel = isPJ
    ? 'Distribuição Extra / Bônus (R$)'
    : isServidor
    ? 'Gratificação Extraordinária (R$)'
    : 'Valor Bruto da PLR (R$)';
  const plrDateLabel = isPJ
    ? 'Data da Distribuição Extra'
    : isServidor
    ? 'Data da Gratificação'
    : 'Data de Pagamento da PLR';
  const plrNote = isPJ
    ? 'Distribuição adicional de lucros em data específica. Isenta de IR no Simples Nacional.'
    : isServidor
    ? 'Gratificação eventual não recorrente. Tributada pela tabela IRRF normal.'
    : 'Participação nos Lucros e Resultados tributada por tabela própria mais favorável que o IRRF mensal.';

  return (
    <div className="glass-card animate-step-enter">
      <span className="label-ui tone-muted num">Passo 04 · Benefícios</span>
      <h2 className="step-heading">
        {isPJ ? 'Benefícios e Distribuição de Lucros' : 'Benefícios e PLR'}
      </h2>
      <p className="step-lead">
        {isPJ
          ? 'Informe os benefícios recebidos via empresa. Eles entram no cálculo da remuneração total.'
          : 'Informe tickets, PLR e planos custeados pela empresa. Eles compõem sua remuneração total além do salário.'}
      </p>

      {/* PJ: Distribuição de lucros mensal */}
      {isPJ && (
        <div className="section-panel section-panel--elevated">
          <label htmlFor="distribuicao_lucros" className="field-label">Distribuição de Lucros Mensal (R$)</label>
          <p className="field-help">
            Valor que você distribui mensalmente como lucro para si. Isento de IR no Simples Nacional.
          </p>
          <MathInput
            id="distribuicao_lucros"
            value={data.distribuicao_lucros || 0}
            onChange={(val) => update('distribuicao_lucros', val)}
            placeholder="Ex: 8000.00"
          />
        </div>
      )}

      {/* Ticket mensal */}
      <div className="section-panel">
        <label htmlFor="ticket_mensal" className="field-label">
          {isPJ ? 'Ticket / Vale Refeição (R$)' : 'Ticket Mensal — VR/VA (R$)'}
        </label>
        <p className="field-help">
          {isPJ
            ? 'Vale alimentação ou refeição pago pela empresa. Entra no saldo em conta.'
            : 'Vale Refeição e/ou Alimentação recebido mensalmente. Não é tributado — entra direto no saldo disponível.'}
        </p>
        <MathInput
          id="ticket_mensal"
          value={data.ticket_mensal || 0}
          onChange={(val) => update('ticket_mensal', val)}
          placeholder="Ex: 1510.51"
        />
      </div>

      {/* Ticket natal e PLR (não-PJ) */}
      {!isPJ && (
        <div className="section-panel">
          <h3 className="section-title" style={{ marginBottom: '0.85rem' }}>
            {isServidor ? 'Benefícios Anuais' : 'Ticket de Natal'}
          </h3>
          <div className="grid-2">
            <div>
              <label htmlFor="ticket_anual" className="field-label">Valor do Ticket de Natal (R$)</label>
              <p className="field-help">
                {isServidor ? 'Cesta ou cartão de natal, se houver.' : 'Cesta de natal fornecida pela empresa. Não tributado.'}
              </p>
              <MathInput
                id="ticket_anual"
                value={data.ticket_anual || 0}
                onChange={(val) => update('ticket_anual', val)}
                placeholder="Ex: 1943.90"
              />
            </div>
            <div>
              <label htmlFor="data_ticket_anual" className="field-label">Data do Ticket de Natal</label>
              <p className="field-help">
                Data em que será creditado na projeção.
              </p>
              <input
                id="data_ticket_anual"
                type="date"
                className="input-field num"
                value={data.data_ticket_anual && !isNaN(data.data_ticket_anual.getTime()) ? data.data_ticket_anual.toISOString().split('T')[0] : ''}
                onChange={(e) => update('data_ticket_anual', new Date(e.target.value))}
              />
            </div>
          </div>
        </div>
      )}

      {/* PLR / Bônus */}
      <div className="section-panel">
        <h3 className="section-title">
          {isPJ ? 'Distribuição / Bônus Pontual' : isServidor ? 'Gratificação Extraordinária' : 'Participação nos Lucros e Resultados'}
        </h3>
        <p className="field-help">{plrNote}</p>
        <div className="grid-2">
          <div>
            <label htmlFor="plr_bruto" className="field-label">{plrLabel}</label>
            <p className="field-help">
              Suporta expressões matemáticas como 2*8356.82.
            </p>
            <MathInput
              id="plr_bruto"
              value={data.plr_bruto || 0}
              onChange={(val) => update('plr_bruto', val)}
              placeholder="2*8356.82 ou 16713.64"
            />
          </div>
          <div>
            <label htmlFor="data_plr" className="field-label">{plrDateLabel}</label>
            <p className="field-help">
              Data de pagamento prevista na projeção.
            </p>
            <input
              id="data_plr"
              type="date"
              className="input-field num"
              value={data.data_plr && !isNaN(data.data_plr.getTime()) ? data.data_plr.toISOString().split('T')[0] : ''}
              onChange={(e) => update('data_plr', new Date(e.target.value))}
            />
          </div>
        </div>
      </div>

      {/* Planos custeados pela empresa */}
      <div>
        <h3 className="section-title">
          {isPJ ? 'Benefícios em Espécie' : isServidor ? 'Benefícios do Cargo' : 'Planos Custeados pela Empresa'}
        </h3>
        <p className="field-help">
          {isPJ
            ? 'Informe o custo real dos planos contratados via empresa para si. Compõem o custo-benefício total.'
            : 'Informe o custo total de cada plano, não o valor descontado em folha. Eles representam remuneração indireta.'}
        </p>

        <div className="section-panel grid-3" style={{ marginBottom: 0 }}>
          <div>
            <label htmlFor="plano_saude" className="field-label">Plano de Saúde (R$)</label>
            <MathInput
              id="plano_saude"
              value={data.plano_saude || 0}
              onChange={(val) => update('plano_saude', val)}
              placeholder="Ex: 629.15"
            />
          </div>
          <div>
            <label htmlFor="plano_odonto" className="field-label">Plano Odontológico (R$)</label>
            <MathInput
              id="plano_odonto"
              value={data.plano_odonto || 0}
              onChange={(val) => update('plano_odonto', val)}
              placeholder="Ex: 11.26"
            />
          </div>
          <div>
            <label htmlFor="seguro_vida" className="field-label">Seguro de Vida (R$)</label>
            <MathInput
              id="seguro_vida"
              value={data.seguro_vida || 0}
              onChange={(val) => update('seguro_vida', val)}
              placeholder="Ex: 15.93"
            />
          </div>
        </div>
      </div>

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
