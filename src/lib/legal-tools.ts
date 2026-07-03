// Herramientas legales adicionales — LFT / CFF / Código Civil (2025)
import { fmtMXN, UMA_DIARIA, calcPrimaAntiguedad, PRIMA_ANT_DIAS } from "./lft-calc";

export { fmtMXN, UMA_DIARIA };

/* ---------- Despido injustificado (Art. 48, 50 LFT) ---------- */
export type DespidoInput = { salarioDiario: number; antiguedadAnios: number; mesesSalariosCaidos: number };
export type DespidoResult = {
  total: number;
  items: { name: string; meta?: string; value: number }[];
  legal: string;
  note: string;
};

export function calcDespidoInjustificado(i: DespidoInput): DespidoResult {
  const S = i.salarioDiario;
  const Y = Math.max(0, Math.floor(i.antiguedadAnios));
  const meses = Math.min(12, Math.max(0, i.mesesSalariosCaidos)); // Reforma 2012: tope 12 meses
  const indemn3 = 90 * S; // 3 meses de salario
  const veinteDias = 20 * Y * S; // 20 días por año
  const primaAnt = calcPrimaAntiguedad({ salarioDiario: S, antiguedad: Y }).total;
  const salariosCaidos = meses * 30 * S;
  const items = [
    { name: "Indemnización constitucional", meta: "3 meses (90 días) × salario", value: indemn3 },
    { name: "20 días por año trabajado", meta: `20 × ${Y} × ${fmtMXN(S)}`, value: veinteDias },
    { name: "Prima de antigüedad", meta: `12 × ${Y} × salario (tope 2 UMA)`, value: primaAnt },
    { name: "Salarios caídos", meta: `${meses} meses × 30 × ${fmtMXN(S)}`, value: salariosCaidos },
  ];
  return {
    total: indemn3 + veinteDias + primaAnt + salariosCaidos,
    items,
    legal: `Arts. 48, 50 y 162 LFT · Prima antigüedad ${PRIMA_ANT_DIAS} días/año`,
    note: "Reforma 2012: salarios caídos limitados a 12 meses; posterior a esa fecha se generan intereses del 2% mensual.",
  };
}

/* ---------- Pensión alimenticia (Código Civil Federal — variable por Estado) ---------- */
export function calcPensionAlimenticia(i: { salarioMensual: number; acreedores: number }) {
  const S = Math.max(0, i.salarioMensual);
  const n = Math.max(1, Math.min(5, Math.floor(i.acreedores)));
  // Criterio jurisprudencial común: 15% por acreedor, tope práctico 50%.
  const pct = Math.min(0.5, 0.15 * n);
  const monto = S * pct;
  return {
    total: monto,
    porcentaje: pct,
    items: [
      { name: `${(pct * 100).toFixed(0)}% de percepciones netas`, meta: `${n} acreedor(es) alimentario(s)`, value: monto },
    ],
    legal: "Arts. 308–311 CCF · criterio jurisprudencial SCJN",
    note: "El monto varía por Estado y proporcionalidad (necesidad del acreedor / posibilidad del deudor). Máximo prudencial 50%.",
  };
}

/* ---------- ISR mensual estimado 2025 (tarifa Art. 96 LISR) ---------- */
const ISR_TARIFA_2025 = [
  { li: 0.01,       ls: 746.04,     cf: 0,          tasa: 1.92 },
  { li: 746.05,     ls: 6332.05,    cf: 14.32,      tasa: 6.40 },
  { li: 6332.06,    ls: 11128.01,   cf: 371.83,     tasa: 10.88 },
  { li: 11128.02,   ls: 12935.82,   cf: 893.63,     tasa: 16.00 },
  { li: 12935.83,   ls: 15487.71,   cf: 1182.88,    tasa: 17.92 },
  { li: 15487.72,   ls: 31236.49,   cf: 1640.18,    tasa: 21.36 },
  { li: 31236.50,   ls: 49233.00,   cf: 5004.12,    tasa: 23.52 },
  { li: 49233.01,   ls: 93993.90,   cf: 9236.89,    tasa: 30.00 },
  { li: 93993.91,   ls: 125325.20,  cf: 22665.17,   tasa: 32.00 },
  { li: 125325.21,  ls: 375975.61,  cf: 32691.18,   tasa: 34.00 },
  { li: 375975.62,  ls: Infinity,   cf: 117912.32,  tasa: 35.00 },
];

const SUBSIDIO_2025 = [
  { li: 0.01,     ls: 1768.96,  s: 407.02 },
  { li: 1768.97,  ls: 2653.38,  s: 406.83 },
  { li: 2653.39,  ls: 3472.84,  s: 406.62 },
  { li: 3472.85,  ls: 3537.87,  s: 392.77 },
  { li: 3537.88,  ls: 4446.15,  s: 382.46 },
  { li: 4446.16,  ls: 4717.18,  s: 354.23 },
  { li: 4717.19,  ls: 5335.42,  s: 324.87 },
  { li: 5335.43,  ls: 6224.67,  s: 294.63 },
  { li: 6224.68,  ls: 7113.90,  s: 253.54 },
  { li: 7113.91,  ls: 7382.33,  s: 217.61 },
  { li: 7382.34,  ls: Infinity, s: 0 },
];

export function calcISRMensual(sueldoMensual: number) {
  const S = Math.max(0, sueldoMensual);
  const rango = ISR_TARIFA_2025.find(r => S >= r.li && S <= r.ls)!;
  const excedente = S - rango.li;
  const impMarg = excedente * (rango.tasa / 100);
  const isrCausado = rango.cf + impMarg;
  const sub = SUBSIDIO_2025.find(r => S >= r.li && S <= r.ls)?.s ?? 0;
  const isrNeto = Math.max(0, isrCausado - sub);
  const neto = S - isrNeto;
  return {
    total: isrNeto,
    neto,
    items: [
      { name: "ISR causado", meta: `Tarifa ${rango.tasa}% marginal`, value: isrCausado },
      { name: "Subsidio al empleo", meta: "Aplicable si procede", value: -sub },
      { name: "ISR a retener", value: isrNeto },
      { name: "Sueldo neto estimado", value: neto },
    ],
    legal: "Art. 96 LISR · Tarifa mensual 2025 (DOF)",
    note: "Estimación bruta. No incluye IMSS, subsidios ni deducciones personales.",
  };
}

/* ---------- Diagnóstico rápido despido (checklist) ---------- */
export type DiagQuestion = { id: string; text: string; scoreYes: number; scoreNo?: number };
export const DIAG_DESPIDO: DiagQuestion[] = [
  { id: "aviso", text: "¿Te entregaron aviso por escrito con la causal de rescisión?", scoreYes: -2, scoreNo: 3 },
  { id: "causa", text: "¿La causa aducida encaja en el Art. 47 LFT?", scoreYes: -3, scoreNo: 3 },
  { id: "tiempo", text: "¿Han pasado menos de 2 meses desde el despido?", scoreYes: 2, scoreNo: -4 },
  { id: "testigos", text: "¿Cuentas con testigos o pruebas del despido verbal?", scoreYes: 2, scoreNo: 0 },
  { id: "cfdi", text: "¿Tienes CFDI de nómina o contrato firmado?", scoreYes: 2, scoreNo: -1 },
  { id: "renuncia", text: "¿Firmaste renuncia bajo presión o engaño?", scoreYes: 3, scoreNo: 0 },
];

/* ---------- Plazos legales clave (referencia) ---------- */
export const PLAZOS = [
  { area: "Laboral", regla: "Prescripción para reclamar despido", plazo: "2 meses", art: "Art. 518 LFT" },
  { area: "Laboral", regla: "Reclamar prestaciones devengadas", plazo: "1 año", art: "Art. 516 LFT" },
  { area: "Laboral", regla: "Prima de antigüedad", plazo: "2 años", art: "Art. 519 LFT" },
  { area: "Fiscal",  regla: "Recurso de revocación (SAT)", plazo: "30 días hábiles", art: "Art. 121 CFF" },
  { area: "Fiscal",  regla: "Juicio contencioso (TFJA)", plazo: "30 días hábiles", art: "Art. 13 LFPCA" },
  { area: "Fiscal",  regla: "Amparo indirecto vs. actos SAT", plazo: "15 días hábiles", art: "Art. 17 LA" },
  { area: "Fiscal",  regla: "Prescripción crédito fiscal", plazo: "5 años", art: "Art. 146 CFF" },
  { area: "Penal",   regla: "Impugnar auto de vinculación", plazo: "3 días hábiles", art: "Art. 471 CNPP" },
  { area: "Penal",   regla: "Amparo indirecto penal", plazo: "15 días hábiles", art: "Art. 17 LA" },
  { area: "Penal",   regla: "Prescripción delitos fiscales", plazo: "5 años (regla general)", art: "Art. 100 CFF" },
];