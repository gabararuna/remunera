import test from 'node:test';
import assert from 'node:assert/strict';
import * as c from '../src/lib/calculator.ts';

const perto = (a, b) => assert.ok(Math.abs(a - b) < 0.011, `${a} deveria ser ${b}`);
const base = {
  regime_trabalho: 'clt', data_inicio: new Date(2026, 0, 1), meses_projecao: 12, salario_bruto: 8000,
  aumento_percentual: 0, previdencia_valor: 0, plano_saude: 0, plano_odonto: 0, seguro_vida: 0,
  outros_descontos: 0, dependentes: 0, ferias: [], ticket_mensal: 0, ticket_anual: 0, plr_bruto: 0, dia_pagamento: 'ultimo',
};

// Exemplos do Comunicado SIPEC 566295 (Lei 15.270/2025): rendimento, previdência, IRRF
test('IRRF mensal de 2026 segue os exemplos oficiais', () => {
  for (const [rendimento, previdencia, irrf] of [
    [4000, 373.41, 0], [5000, 509.60, 0], [5000.01, 509.60, 0], [5250, 544.60, 89.53],
    [6482.38, 623.18, 587.03], [7350, 838.60, 881.91], [7350.01, 838.60, 881.91],
  ]) perto(c.calcular_irrf_mensal(rendimento, previdencia), irrf);
});

test('INSS não salta ao passar do teto', () => {
  perto(c.calcular_inss(8475.55), 988.09);
  perto(c.calcular_inss(8476), 988.09);
  perto(c.calcular_inss(30000), 988.09);
});

test('servidor federal usa as faixas de 2026 até 22%', () => {
  perto(c.calcular_rpps_federal(6000), 641.52); // Portaria MPS/MF 13/2026, Anexo III
  perto(c.calcular_rpps_federal(60000), 988.09 + 6038.75 * 0.145 + 14514.27 * 0.165 + 27577.16 * 0.19 + 3394.27 * 0.22);
});

test('rescisão não desconta INSS nem IR de aviso e férias indenizados', () => {
  const r = c.calcularRescisao({ ...base, tipo_demissao: 'sem_justa_causa', data_admissao: new Date(2023, 0, 10), data_demissao: new Date(2026, 5, 20), saldo_fgts: 10000, ferias_vencidas_dias: 30, aviso_previo_trabalhado: false });
  const isentas = r.verbas.filter(v => /Aviso|Férias/.test(v.descricao));
  assert.equal(isentas.length, 3);
  for (const v of isentas) { assert.equal(v.inss + v.irrf, 0); assert.equal(v.liquido, v.bruto); }
  assert.ok(r.verbas.filter(v => /Saldo|13º/.test(v.descricao)).every(v => v.inss > 0));
});

test('salário de R$ 5.000 não paga IR no ano, nem no 13º', () => {
  perto(c.calcularProjecao({ ...base, salario_bruto: 5000 }).reduce((s, r) => s + r.irrf, 0), 0);
});

test('servidor não tem FGTS', () => {
  const r = c.calcularProjecao({ ...base, regime_trabalho: 'servidor_federal', ferias: [{ inicio: new Date(2026, 6, 6), dias: 15 }] });
  assert.equal(r.reduce((s, x) => s + x.fgts, 0), 0);
});

test('guia: exemplo de R$ 8.000 na CLT', () => {
  const inss = c.calcular_inss(8000);
  perto(inss, 921.51);
  perto(c.calcular_irrf_mensal(8000, inss), 1037.85);
});

test('gratificação do servidor soma ao salário do mês no IR', () => {
  const r = c.calcularProjecao({ ...base, regime_trabalho: 'servidor_federal', salario_bruto: 10000, plr_bruto: 4000, data_plr: new Date(2026, 5, 10) });
  perto(r.find(x => /Gratifica/.test(x.descricao)).irrf, 1100); // 27,5% de 4.000
});
