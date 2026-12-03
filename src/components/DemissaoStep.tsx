import type { SalaryParams, TipoDemissao } from '../types';
import { MathInput } from './MathInput';
import { calcularDiasAvisoPrevio, calcularFeriasProporcionaisMeses } from '../lib/calculator';
import {
  AlertIcon,
  ArrowLeftIcon,
  ArrowRightIcon,
  InfoIcon,
  Switch,
} from './NumeraBrand';

interface Props {
  data: SalaryParams;
  update: <K extends keyof SalaryParams>(k: K, v: SalaryParams[K]) => void;
  onNext: () => void;
  onBack: () => void;
}

const TIPO_LABELS: Record<
  TipoDemissao,
  { label: string; tone: 'warning' | 'negative' | 'positive'; desc: string }
> = {
  pedido_demissao: {
    label: 'Pedido de Demissão',
    tone: 'warning',
    desc: 'Você decide sair. Sem aviso prévio indenizado pela empresa e sem multa de FGTS.',
  },
  justa_causa: {
    label: 'Demissão por Justa Causa',
    tone: 'negative',
    desc: 'Empresa demite por falta grave. Sem férias proporcionais, sem 13º proporcional, sem FGTS.',
  },
  sem_justa_causa: {
    label: 'Demissão Sem Justa Causa',
    tone: 'positive',
    desc: 'Empresa demite sem motivo grave. Recebe aviso prévio indenizado + multa 40% FGTS.',
  },
};

export function DemissaoStep({ data, update, onNext, onBack }: Props) {
  const regime = data.regime_trabalho || 'clt';
  const isPJ = regime === 'pj';
  const isServidor = regime === 'servidor_federal' || regime === 'servidor_estadual';
  const naoAplicavel = isPJ || isServidor;

  const tipo = data.tipo_demissao;
  const isSemJustaCausa = tipo === 'sem_justa_causa';
  const isPedido = tipo === 'pedido_demissao';
  const isJustaCausa = tipo === 'justa_causa';

  const diasAviso =
    data.data_admissao && data.data_demissao
      ? calcularDiasAvisoPrevio(data.data_admissao, data.data_demissao)
      : 30;

  const feriasAvos =
    data.data_admissao && data.data_demissao
      ? calcularFeriasProporcionaisMeses(data.data_admissao, data.data_demissao)
      : null;

  const canProceed =
    naoAplicavel ||
    !data.simular_demissao ||
    (!!data.data_demissao && !!data.data_admissao);

  const currentTipo = TIPO_LABELS[tipo];

  return (
    <div className="wizard-step">
      <span className="label-ui tone-muted num wizard-eyebrow">Passo 6 de 7</span>
      <h2 className="wizard-heading">
        Quer ver quanto recebe na <strong>rescisão</strong>?
      </h2>
      <p className="wizard-lead">
        Opcional. Simule aviso prévio, férias proporcionais, 13º e multa de 40% do FGTS em segundos.
      </p>

      {/* PJ: nota explicativa */}
      {isPJ && (
        <div className="callout callout--warning">
          <AlertIcon size={18} />
          <div>
            <span className="callout-title">PJ não possui rescisão CLT</span>
            O encerramento de uma empresa PJ não gera verbas rescisórias como aviso prévio, multa de FGTS ou 13º proporcional.
            O encerramento deve ser formalizado junto à Receita Federal e à Junta Comercial.
          </div>
        </div>
      )}

      {/* Servidor: nota explicativa */}
      {isServidor && (
        <div className="callout callout--info">
          <InfoIcon size={18} />
          <div>
            <span className="callout-title">Servidores Públicos Estáveis não têm rescisão CLT</span>
            {regime === 'servidor_federal'
              ? 'Servidores federais efetivos possuem estabilidade após 3 anos (art. 41 CF). O desligamento ocorre por exoneração voluntária, aposentadoria ou processo administrativo disciplinar, sem as verbas rescisórias do regime CLT.'
              : 'Servidores estaduais efetivos possuem estabilidade constitucional. O desligamento ocorre por exoneração, aposentadoria ou processo administrativo, conforme o Estatuto do servidor do estado.'}
          </div>
        </div>
      )}

      {/* Toggle e simulação de rescisão para CLT */}
      {!naoAplicavel && (
        <>
          <div className="section-panel">
            <Switch
              id="simular_demissao"
              checked={data.simular_demissao}
              onChange={(checked) => update('simular_demissao', checked)}
              label="Simular o recebimento de verbas rescisórias"
              description="Corta a projeção mensal no mês anterior ao desligamento e detalha cada verba."
            />
          </div>

          {data.simular_demissao && (
            <div className="animate-card-reveal" style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
              {/* Tipo de demissão */}
              <div>
                <span className="field-label">Tipo de demissão</span>
                <div className="grid-3">
                  {(Object.entries(TIPO_LABELS) as [TipoDemissao, typeof TIPO_LABELS[TipoDemissao]][]).map(([key, info]) => {
                    const active = tipo === key;
                    return (
                      <button
                        key={key}
                        type="button"
                        onClick={() => update('tipo_demissao', key)}
                        aria-pressed={active}
                        className={`option-card ${active ? `option-card--${info.tone}-active` : ''}`}
                      >
                        <div className={`option-card-title ${active ? `tone-${info.tone}` : ''}`}>
                          {info.label}
                        </div>
                        <div className="option-card-desc">{info.desc}</div>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Datas */}
              <div className="grid-2">
                <div>
                  <label htmlFor="data_admissao" className="field-label">Data de Admissão</label>
                  <input
                    id="data_admissao"
                    type="date"
                    className="input-field num"
                    value={data.data_admissao && !isNaN(data.data_admissao.getTime()) ? data.data_admissao.toISOString().split('T')[0] : ''}
                    onChange={(e) => update('data_admissao', e.target.value ? new Date(e.target.value + 'T12:00:00') : null)}
                  />
                </div>
                <div>
                  <label htmlFor="data_demissao" className="field-label">Data de Demissão</label>
                  <input
                    id="data_demissao"
                    type="date"
                    className="input-field num"
                    value={data.data_demissao && !isNaN(data.data_demissao.getTime()) ? data.data_demissao.toISOString().split('T')[0] : ''}
                    onChange={(e) => update('data_demissao', e.target.value ? new Date(e.target.value + 'T12:00:00') : null)}
                  />
                </div>
              </div>

              {/* Férias proporcionais */}
              {!isJustaCausa && feriasAvos !== null && (
                <div className="section-panel" style={{ marginBottom: 0 }}>
                  <h3 className="section-title">Férias Proporcionais</h3>
                  <p className="field-help" style={{ marginBottom: 0 }}>
                    <span className="num">{feriasAvos}</span> {feriasAvos === 1 ? 'avo' : 'avos'}, calculado automaticamente com base nas datas informadas.
                  </p>
                </div>
              )}

              {/* Aviso prévio */}
              {isSemJustaCausa && data.data_admissao && data.data_demissao && (
                <div className="section-panel" style={{ marginBottom: 0 }}>
                  <h3 className="section-title">
                    Aviso Prévio: <span className="num">{diasAviso}</span> dias (Lei 12.506/2011)
                  </h3>
                  <p className="field-help">
                    <span className="num">30</span> dias base + <span className="num">3</span> dias por ano completo trabalhado (máx. <span className="num">90</span> dias).
                  </p>
                  <Switch
                    id="aviso_trabalhado"
                    checked={data.aviso_previo_trabalhado}
                    onChange={(checked) => update('aviso_previo_trabalhado', checked)}
                    label="Vou trabalhar o aviso prévio (não será indenizado)"
                  />
                </div>
              )}

              {/* Saldo FGTS */}
              {isSemJustaCausa && (
                <div className="section-panel" style={{ marginBottom: 0 }}>
                  <label htmlFor="saldo_fgts" className="field-label">Saldo do FGTS Acumulado (R$)</label>
                  <p className="field-help">
                    Consulte seu saldo no app FGTS. Será calculada a multa rescisória de <span className="num">40%</span>.
                  </p>
                  <MathInput
                    id="saldo_fgts"
                    value={data.saldo_fgts || 0}
                    onChange={(val) => update('saldo_fgts', val)}
                    placeholder="Ex: 12500.00"
                  />
                </div>
              )}

              {/* Férias vencidas */}
              <div className="section-panel" style={{ marginBottom: 0 }}>
                <label htmlFor="ferias_vencidas_dias" className="field-label">Férias Vencidas Não Gozadas (dias)</label>
                <p className="field-help">
                  Informe o número de dias se houver férias vencidas.{' '}
                  {isJustaCausa ? 'Na justa causa, são pagas sem encargos.' : 'São pagas com adicional de 1/3.'}
                </p>
                <MathInput
                  id="ferias_vencidas_dias"
                  value={data.ferias_vencidas_dias || 0}
                  onChange={(val) => update('ferias_vencidas_dias', Math.floor(Math.max(0, Math.min(30, val))))}
                  placeholder="Ex: 30"
                />
              </div>

              {/* Info box por tipo */}
              <div className={`callout callout--${currentTipo.tone}`} style={{ marginBottom: 0 }}>
                <InfoIcon size={18} />
                <div>
                  <span className="callout-title">{currentTipo.label}: o que você recebe</span>
                  {isPedido && (
                    <ul style={{ paddingLeft: '1.25rem', lineHeight: 1.75 }}>
                      <li>Saldo de salário proporcional ao mês</li>
                      <li>Férias vencidas + 1/3 (se houver)</li>
                      <li>Férias proporcionais + 1/3</li>
                      <li>13º proporcional</li>
                      <li className="tone-muted">Sem aviso prévio indenizado</li>
                      <li className="tone-muted">Sem multa de 40% sobre FGTS</li>
                      <li className="tone-muted">Sem seguro-desemprego</li>
                    </ul>
                  )}
                  {isJustaCausa && (
                    <ul style={{ paddingLeft: '1.25rem', lineHeight: 1.75 }}>
                      <li>Saldo de salário proporcional ao mês</li>
                      <li>Férias vencidas não gozadas</li>
                      <li className="tone-muted">Sem férias proporcionais</li>
                      <li className="tone-muted">Sem 13º proporcional</li>
                      <li className="tone-muted">Sem aviso prévio</li>
                      <li className="tone-muted">Sem multa de 40% sobre FGTS</li>
                    </ul>
                  )}
                  {isSemJustaCausa && (
                    <ul style={{ paddingLeft: '1.25rem', lineHeight: 1.75 }}>
                      <li>Saldo de salário proporcional ao mês</li>
                      <li>Aviso prévio indenizado (<span className="num">{diasAviso}</span> dias), quando indenizado</li>
                      <li>Férias vencidas + 1/3 (se houver)</li>
                      <li>Férias proporcionais + 1/3</li>
                      <li>13º proporcional</li>
                      <li className="tone-positive">Multa rescisória de 40% sobre o saldo FGTS</li>
                      <li className="tone-positive">Saque do FGTS e Seguro-desemprego</li>
                    </ul>
                  )}
                </div>
              </div>
            </div>
          )}
        </>
      )}

      <div className="step-actions">
        <button type="button" className="btn-secondary" onClick={onBack}>
          <ArrowLeftIcon size={16} />
          <span>Voltar</span>
        </button>
        <button
          type="button"
          className="btn-primary"
          onClick={onNext}
          disabled={!canProceed}
        >
          <span>Calcular meu salário real</span>
          <ArrowRightIcon size={16} />
        </button>
      </div>
    </div>
  );
}
