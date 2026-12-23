import type { SalaryParams } from '../types';
import { MathInput } from './MathInput';
import { ArrowLeftIcon, ArrowRightIcon, ChevronDownIcon, InfoIcon, Switch } from './NumeraBrand';

interface Props {
  data: SalaryParams;
  update: <K extends keyof SalaryParams>(k: K, v: SalaryParams[K]) => void;
  onNext: () => void;
  onBack: () => void;
}

export function DescontosStep({ data, update, onNext, onBack }: Props) {
  const isPJ = data.regime_trabalho === 'pj';
  const isServidorEstadual = data.regime_trabalho === 'servidor_estadual';
  const isServidor = data.regime_trabalho === 'servidor_federal' || isServidorEstadual;

  return (
    <div className="wizard-step">
      <span className="label-ui tone-muted num wizard-eyebrow">Passo 5 de 7</span>
      <h2 className="wizard-heading">
        O que <strong>sai da sua folha</strong> todo mês?
      </h2>
      <p className="wizard-lead">
        {isPJ
          ? 'Informe despesas fixas da empresa e contribuições ao INSS ou previdência.'
          : 'Dependentes, coparticipação e previdência ajustam o IRRF e revelam o líquido exato.'}
      </p>

      {/* Dependentes */}
      <div className="section-panel">
        <label htmlFor="dependentes" className="field-label">Número de Dependentes (IRRF)</label>
        <p className="field-help">
          Cada dependente reduz a base do IRRF em <span className="num">R$ 189,59</span>/mês. Filhos, cônjuge e outros seguem as regras da Receita Federal.
        </p>
        <MathInput
          id="dependentes"
          value={data.dependentes}
          onChange={(val) => update('dependentes', Math.floor(Math.max(0, val)))}
          placeholder="Ex: 0"
        />
      </div>

      {/* PJ: alíquota INSS */}
      {isPJ && (
        <div className="section-panel">
          <label htmlFor="aliquota_inss_pj" className="field-label">Alíquota INSS Contribuinte Individual</label>
          <p className="field-help">
            Calculado sobre o pró-labore, limitado ao teto do RGPS (<span className="num">R$ 8.475,55</span>).
          </p>
          <div className="select-wrap">
            <select
              id="aliquota_inss_pj"
              className="input-field num"
              value={data.aliquota_inss_pj || 11}
              onChange={(e) => update('aliquota_inss_pj', Number(e.target.value))}
            >
              <option value={5}>5%: MEI (apenas aposentadoria, sem auxílio-doença)</option>
              <option value={11}>11%: Plano Simplificado (apenas aposentadoria)</option>
              <option value={20}>20%: Plano Completo (cobertura total)</option>
            </select>
            <ChevronDownIcon size={16} className="select-chevron" />
          </div>
        </div>
      )}

      {/* Servidor Estadual: alíquota RPPS */}
      {isServidorEstadual && (
        <div className="section-panel">
          <label htmlFor="aliquota_rpps_estadual" className="field-label">Alíquota RPPS Estadual (%)</label>
          <p className="field-help">
            Cada estado define sua própria alíquota. Referências comuns: RS <span className="num">11%</span>, SP <span className="num">11% a 14%</span>, RJ <span className="num">14%</span>, MG <span className="num">14%</span>.
          </p>
          <MathInput
            id="aliquota_rpps_estadual"
            value={data.aliquota_rpps_estadual || 14}
            onChange={(val) => update('aliquota_rpps_estadual', val)}
            placeholder="Ex: 14"
          />
        </div>
      )}

      {/* Servidor Federal: nota informativa */}
      {data.regime_trabalho === 'servidor_federal' && (
        <div className="callout callout--info">
          <InfoIcon size={18} />
          <div>
            <span className="callout-title">RPPS Federal calculado automaticamente</span>
            Alíquotas progressivas (EC 103/2019): <span className="num">de 7,5% a 22%</span>, aplicadas por faixa sobre o vencimento inteiro.
            Para servidores que ingressaram <strong>após fevereiro de 2013</strong>, o RPPS incide apenas até o teto do RGPS (R$ 8.475,55), e o excedente é coberto pelo <strong>Funpresp</strong>. Nesse caso, o desconto real acima do teto é menor que o simulado.
          </div>
        </div>
      )}

      {/* Descontos fixos */}
      <div className="section-panel">
        <label htmlFor="outros_descontos" className="field-label">
          {isPJ ? 'Despesas Fixas PJ (R$/mês)' : 'Desconto em Folha de Benefícios (R$/mês)'}
        </label>
        <p className="field-help">
          {isPJ
            ? 'Inclua contador, softwares, taxas bancárias e outros custos fixos mensais da empresa.'
            : 'Valor total descontado em folha pelo uso dos benefícios (plano de saúde, odonto, etc.).'}
        </p>
        <MathInput
          id="outros_descontos"
          value={data.outros_descontos || 0}
          onChange={(val) => update('outros_descontos', val)}
          placeholder={isPJ ? 'Ex: 200.00 (contador)' : 'Ex: 14.83'}
        />
      </div>

      {/* Previdência privada */}
      <div className="section-panel" style={{ marginBottom: 0 }}>
        <label htmlFor="previdencia_valor" className="field-label">
          {isPJ ? 'Previdência Privada / PGBL (R$/mês)' : isServidor ? 'Previdência Complementar (R$/mês)' : 'Previdência Privada (R$/mês)'}
        </label>
        {data.regime_trabalho === 'servidor_federal' && (
          <p className="field-help">
            Para servidores pós-2013: contribuição ao Funpresp (Exe, Leg ou Jud). Para os demais, use este campo para plano privado adicional opcional (PGBL/VGBL).
          </p>
        )}
        {isServidorEstadual && (
          <p className="field-help">
            Contribuição ao fundo complementar do seu estado (ex: Prevcom-RS, SPPrev, Funprev), se houver, ou plano privado adicional.
          </p>
        )}
        {!isServidor && (
          <p className="field-help">
            Contribuição mensal ao PGBL ou VGBL. Dedutível no IR até <span className="num">12%</span> da renda bruta anual no modelo completo.
          </p>
        )}
        <MathInput
          id="previdencia_valor"
          value={data.previdencia_valor || 0}
          onChange={(val) => update('previdencia_valor', val)}
          placeholder="Ex: 167.14"
        />

        {!isPJ && !isServidor && (
          <div style={{ marginTop: '1.15rem', paddingTop: '1rem', borderTop: '1px solid rgb(var(--c-ov) / 0.08)' }}>
            <Switch
              id="incide_prev_13"
              checked={data.incide_prev_13}
              onChange={(checked) => update('incide_prev_13', checked)}
              label="Descontar previdência também no 13º salário"
            />
          </div>
        )}
      </div>

      <div className="step-actions">
        <button type="button" className="btn-secondary" onClick={onBack}>
          <ArrowLeftIcon size={16} />
          <span>Voltar</span>
        </button>
        <button type="button" className="btn-primary" onClick={onNext}>
          <span>Simular rescisão</span>
          <ArrowRightIcon size={16} />
        </button>
      </div>
    </div>
  );
}
