import { useMemo } from 'react';
import type { SalaryParams } from '../types';
import { calcularProjecao, calcularRescisao } from '../lib/calculator';
import { ArrowLeftIcon, ShieldCheckIcon } from './NumeraBrand';

interface Props {
  data: SalaryParams;
  onRestart: () => void;
}

const formatBRL = (val: number) =>
  new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(val);

const TIPO_LABELS: Record<
  string,
  { label: string; tone: 'warning' | 'negative' | 'positive' }
> = {
  pedido_demissao: { label: 'Pedido de Demissão', tone: 'warning' },
  justa_causa: { label: 'Demissão por Justa Causa', tone: 'negative' },
  sem_justa_causa: { label: 'Demissão Sem Justa Causa', tone: 'positive' },
};

const REGIME_LABELS: Record<
  string,
  { label: string; tone: 'positive' | 'warning' | 'info' | 'neutral' }
> = {
  clt: { label: 'CLT', tone: 'positive' },
  pj: { label: 'Pessoa Jurídica', tone: 'warning' },
  servidor_federal: { label: 'Servidor Federal', tone: 'info' },
  servidor_estadual: { label: 'Servidor Estadual', tone: 'neutral' },
};

export function ResultsDashboard({ data, onRestart }: Props) {
  const receitas = useMemo(() => calcularProjecao(data), [data]);
  const rescisao = useMemo(() => (data.simular_demissao ? calcularRescisao(data) : null), [data]);

  const totais = useMemo(() => {
    const t = {
      bruto: 0,
      inss: 0,
      irrf: 0,
      descontos: 0,
      liquido: 0,
      ticket: 0,
      saldo_conta: 0,
      previdencia: 0,
      fgts: 0,
      saldo_real: 0,
      beneficios: 0,
      saldo_total: 0,
    };
    receitas.forEach(r => {
      const saldo_conta_row = r.liquido + r.ticket;
      const saldo_real_row = saldo_conta_row + r.previdencia + r.fgts;
      const saldo_total_row = saldo_real_row + r.beneficios;

      t.bruto += r.bruto;
      t.inss += r.inss;
      t.irrf += r.irrf;
      t.descontos += r.descontos;
      t.liquido += r.liquido;
      t.ticket += r.ticket;
      t.saldo_conta += saldo_conta_row;
      t.previdencia += r.previdencia;
      t.fgts += r.fgts;
      t.saldo_real += saldo_real_row;
      t.beneficios += r.beneficios;
      t.saldo_total += saldo_total_row;
    });
    return t;
  }, [receitas]);

  const months = data.meses_projecao > 0 ? data.meses_projecao : 12;
  const tipoInfo = TIPO_LABELS[data.tipo_demissao] ?? TIPO_LABELS['pedido_demissao'];
  const regime = data.regime_trabalho || 'clt';
  const regimeInfo = REGIME_LABELS[regime] ?? REGIME_LABELS['clt'];
  const isCLT = regime === 'clt';
  const isPJ = regime === 'pj';

  const impostoLabel = isCLT ? 'INSS + IRRF' : isPJ ? 'INSS + IRRF' : 'RPPS + IRRF';
  const saldoRealLabel = isCLT ? 'Prev. + FGTS' : 'Previdência';

  const kpis = [
    {
      label: 'Salário Líquido (4) · 1−2−3',
      value: totais.liquido,
      tone: 'warning',
      cardClass: 'kpi-card--warning',
      dot: 'dot-warning',
      delay: '0ms',
    },
    {
      label: 'Saldo em Conta (6) · 4+5',
      value: totais.saldo_conta,
      tone: 'positive',
      cardClass: 'kpi-card--positive',
      dot: 'dot-positive',
      delay: '60ms',
    },
    {
      label: 'Saldo Real (8) · 6+7',
      value: totais.saldo_real,
      tone: 'real',
      cardClass: 'kpi-card--real',
      dot: 'dot-real',
      delay: '120ms',
    },
    {
      label: 'Saldo Total (10) · 8+9',
      value: totais.saldo_total,
      tone: 'info',
      cardClass: 'kpi-card--info',
      dot: 'dot-info',
      delay: '180ms',
    },
  ];

  return (
    <div className="animate-step-enter">
      {/* KPI Cards */}
      <div className="kpi-grid">
        {kpis.map(kpi => (
          <div
            key={kpi.label}
            className={`kpi-card ${kpi.cardClass} animate-card-reveal`}
            style={{ animationDelay: kpi.delay }}
          >
            <div className="status-dot-wrap">
              <span className={`status-dot ${kpi.dot}`} aria-hidden="true" />
              <h3 className="label-ui tone-muted" style={{ margin: 0 }}>{kpi.label}</h3>
            </div>
            <p className={`kpi-value num tone-${kpi.tone}`}>{formatBRL(kpi.value)}</p>
            <span className="kpi-meta num">
              Média: {formatBRL(kpi.value / months)}/mês
            </span>
          </div>
        ))}
      </div>

      {/* Timeline Table */}
      <div className="glass-card table-card animate-card-reveal" style={{ animationDelay: '220ms' }}>
        <div className="table-card-header">
          <div>
            <span className="label-ui tone-muted">Extrato por mês</span>
            <h2 className="section-title num" style={{ marginTop: '0.25rem', marginBottom: 0 }}>
              Projeção ({months} meses)
            </h2>
          </div>
          <span className={`tag-pill tag-pill--${regimeInfo.tone}`}>
            <span className={`status-dot dot-${regimeInfo.tone}`} aria-hidden="true" />
            <span>{regimeInfo.label}</span>
          </span>
        </div>

        <div className="table-scroll">
          <table className="luxury-table num">
            <thead>
              <tr>
                <th style={{ textAlign: 'left', minWidth: '150px' }}>Evento</th>
                <th>Bruto (1)</th>
                <th className="tone-negative col-negative">{impostoLabel} (2)</th>
                <th className="tone-negative col-negative">Desc (3)</th>
                <th className="tone-warning col-warning">Líquido (4)</th>
                <th>Ticket (5)</th>
                <th className="tone-positive col-positive">Saldo Conta (6)</th>
                <th>{saldoRealLabel} (7)</th>
                <th className="tone-real col-real">Saldo Real (8)</th>
                <th>Indiretos (9)</th>
                <th className="tone-info col-info">Saldo Total (10)</th>
              </tr>
            </thead>
            <tbody>
              {receitas.map((r, i) => {
                const saldo_conta = r.liquido + r.ticket;
                const saldo_real = saldo_conta + r.previdencia + r.fgts;
                const saldo_total = saldo_real + r.beneficios;
                const tributos = r.inss + r.irrf;
                return (
                  <tr key={i}>
                    <td style={{ textAlign: 'left' }}>
                      <div style={{ fontWeight: 500 }}>
                        {r.data.toLocaleDateString('pt-BR', {
                          day: '2-digit',
                          month: '2-digit',
                          year: 'numeric',
                        })}
                      </div>
                      <div className="tone-muted" style={{ fontSize: '0.75rem' }}>
                        {r.descricao}
                      </div>
                    </td>
                    <td>{formatBRL(r.bruto)}</td>
                    <td className="tone-negative" style={{ opacity: tributos > 0 ? 1 : 0.35 }}>
                      {tributos > 0 ? `−${formatBRL(tributos)}` : '-'}
                    </td>
                    <td className="tone-negative" style={{ opacity: r.descontos > 0 ? 1 : 0.35 }}>
                      {r.descontos > 0 ? `−${formatBRL(r.descontos)}` : '-'}
                    </td>
                    <td className="tone-warning col-warning" style={{ fontWeight: 500 }}>{formatBRL(r.liquido)}</td>
                    <td>{formatBRL(r.ticket)}</td>
                    <td className="tone-positive col-positive" style={{ fontWeight: 500 }}>{formatBRL(saldo_conta)}</td>
                    <td>{formatBRL(r.previdencia + r.fgts)}</td>
                    <td className="tone-real col-real" style={{ fontWeight: 500 }}>{formatBRL(saldo_real)}</td>
                    <td style={{ opacity: r.beneficios > 0 ? 1 : 0.35 }}>{formatBRL(r.beneficios)}</td>
                    <td className="tone-info col-info" style={{ fontWeight: 500 }}>{formatBRL(saldo_total)}</td>
                  </tr>
                );
              })}
            </tbody>
            <tfoot>
              <tr>
                <td style={{ textAlign: 'left' }}>Totais</td>
                <td>{formatBRL(totais.bruto)}</td>
                <td className="tone-negative">−{formatBRL(totais.inss + totais.irrf)}</td>
                <td className="tone-negative">−{formatBRL(totais.descontos)}</td>
                <td className="tone-warning col-warning">{formatBRL(totais.liquido)}</td>
                <td>{formatBRL(totais.ticket)}</td>
                <td className="tone-positive col-positive">{formatBRL(totais.saldo_conta)}</td>
                <td>{formatBRL(totais.previdencia + totais.fgts)}</td>
                <td className="tone-real col-real">{formatBRL(totais.saldo_real)}</td>
                <td>{formatBRL(totais.beneficios)}</td>
                <td className="tone-info col-info">{formatBRL(totais.saldo_total)}</td>
              </tr>
            </tfoot>
          </table>
        </div>
      </div>

      {/* Rescisão */}
      {rescisao && (
        <div className="glass-card animate-card-reveal" style={{ marginTop: '2rem', animationDelay: '280ms' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: '1.25rem', marginBottom: '1.75rem' }}>
            <div>
              <span className="label-ui tone-muted">Detalhamento Legal</span>
              <h2 className="step-heading" style={{ marginBottom: '0.5rem' }}>Simulação de Rescisão</h2>
              <span className={`tag-pill tag-pill--${tipoInfo.tone}`}>
                <span className={`status-dot dot-${tipoInfo.tone}`} aria-hidden="true" />
                <span>{tipoInfo.label}</span>
              </span>
            </div>
            <div style={{ textAlign: 'right' }}>
              <span className="label-ui tone-muted">Líquido Total a Receber</span>
              <p className={`kpi-value num tone-${tipoInfo.tone}`} style={{ marginTop: '0.25rem' }}>
                {formatBRL(rescisao.totalLiquido)}
              </p>
            </div>
          </div>

          <div className="kpi-grid" style={{ marginBottom: '1.75rem' }}>
            <div className="section-panel" style={{ marginBottom: 0 }}>
              <span className="label-ui tone-muted">Total Bruto</span>
              <p className="kpi-value num" style={{ fontSize: '1.4rem', marginTop: '0.35rem' }}>
                {formatBRL(rescisao.totalBruto)}
              </p>
            </div>
            <div className="section-panel" style={{ marginBottom: 0 }}>
              <span className="label-ui tone-muted">Descontos (Encargos)</span>
              <p className="kpi-value num tone-negative" style={{ fontSize: '1.4rem', marginTop: '0.35rem' }}>
                −{formatBRL(rescisao.totalInss + rescisao.totalIrrf)}
              </p>
            </div>
            {rescisao.multaFgts > 0 && (
              <div className="section-panel" style={{ marginBottom: 0 }}>
                <span className="label-ui tone-muted">Multa FGTS (40%)</span>
                <p className="kpi-value num tone-positive" style={{ fontSize: '1.4rem', marginTop: '0.35rem' }}>
                  {formatBRL(rescisao.multaFgts)}
                </p>
              </div>
            )}
            {rescisao.fgtsTotal > 0 && (
              <div className="section-panel" style={{ marginBottom: 0 }}>
                <span className="label-ui tone-muted">FGTS Total a Sacar</span>
                <p className="kpi-value num tone-positive" style={{ fontSize: '1.4rem', marginTop: '0.35rem' }}>
                  {formatBRL(rescisao.fgtsTotal)}
                </p>
                <span className="tone-muted" style={{ fontSize: '0.75rem' }}>
                  saldo acumulado + multa
                </span>
              </div>
            )}
          </div>

          <div className="table-scroll">
            <table className="luxury-table num">
              <thead>
                <tr>
                  <th style={{ textAlign: 'left' }}>Verba Rescisória</th>
                  <th>Bruto</th>
                  <th className="tone-negative">INSS</th>
                  <th className="tone-negative">IRRF</th>
                  <th className={`tone-${tipoInfo.tone}`}>Líquido</th>
                  <th style={{ textAlign: 'center' }}>Tributável</th>
                </tr>
              </thead>
              <tbody>
                {rescisao.verbas.map((v, i) => (
                  <tr key={i}>
                    <td style={{ textAlign: 'left' }}>
                      <div style={{ fontWeight: 500 }}>{v.descricao}</div>
                      {v.tooltip && (
                        <div className="tone-muted" style={{ fontSize: '0.75rem', marginTop: '2px', whiteSpace: 'normal' }}>
                          {v.tooltip}
                        </div>
                      )}
                    </td>
                    <td>{formatBRL(v.bruto)}</td>
                    <td className="tone-negative" style={{ opacity: v.inss > 0 ? 1 : 0.35 }}>
                      {v.inss > 0 ? `−${formatBRL(v.inss)}` : '-'}
                    </td>
                    <td className="tone-negative" style={{ opacity: v.irrf > 0 ? 1 : 0.35 }}>
                      {v.irrf > 0 ? `−${formatBRL(v.irrf)}` : '-'}
                    </td>
                    <td className={`tone-${tipoInfo.tone}`} style={{ fontWeight: 500 }}>
                      {formatBRL(v.liquido)}
                    </td>
                    <td style={{ textAlign: 'center' }}>
                      <span className={`tag-pill ${v.tributavel ? 'tag-pill--negative' : 'tag-pill--positive'}`}>
                        {v.tributavel ? 'Sim' : 'Isento'}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
              <tfoot>
                <tr>
                  <td style={{ textAlign: 'left' }}>Totais Rescisórios</td>
                  <td>{formatBRL(rescisao.totalBruto)}</td>
                  <td className="tone-negative">−{formatBRL(rescisao.totalInss)}</td>
                  <td className="tone-negative">−{formatBRL(rescisao.totalIrrf)}</td>
                  <td className={`tone-${tipoInfo.tone}`}>{formatBRL(rescisao.totalLiquido)}</td>
                  <td />
                </tr>
              </tfoot>
            </table>
          </div>

          {data.tipo_demissao === 'sem_justa_causa' && (
            <div className="callout callout--positive" style={{ marginTop: '1.5rem', marginBottom: 0 }}>
              <ShieldCheckIcon size={18} />
              <div>
                <span className="callout-title">Seguro-Desemprego & FGTS</span>
                Como a demissão é sem justa causa, você tem direito ao saque integral do FGTS acumulado e ao seguro-desemprego.
                O valor do seguro depende da média dos seus últimos <span className="num">3</span> salários. Verifique seu saldo e elegibilidade no app{' '}
                <strong>Carteira de Trabalho Digital</strong> ou <strong>FGTS</strong>.
              </div>
            </div>
          )}
        </div>
      )}

      <div style={{ display: 'flex', justifyContent: 'center', marginTop: '2.5rem' }}>
        <button type="button" className="btn-secondary" onClick={onRestart}>
          <ArrowLeftIcon size={16} />
          <span>Nova simulação</span>
        </button>
      </div>
    </div>
  );
}
