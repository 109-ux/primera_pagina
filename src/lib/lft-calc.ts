// Constantes legales 2025 — LFT
export const UMA_DIARIA = 113.24;
export const AGUINALDO_MIN = 15;
export const PRIMA_VAC_PCT = 0.25;
export const PRIMA_ANT_DIAS = 12;
export const DIAS_ANIO = 365;

export const fmtMXN = (n: number) =>
  "$" + (n || 0).toLocaleString("es-MX", { minimumFractionDigits: 2, maximumFractionDigits: 2 });

export function diasVacaciones(y: number): number {
  if (y <= 0) return 0;
  if (y === 1) return 12;
  if (y === 2) return 14;
  if (y === 3) return 16;
  if (y === 4) return 18;
  if (y === 5) return 20;
  return 22 + Math.floor((y - 6) / 5) * 2;
}

export type CalcItem = { name: string; meta?: string; value: number };
export type CalcResult = { total: number; items: CalcItem[]; note?: string; legal: string };

export function calcFiniquito(i: { salarioDiario: number; antiguedad: number; diasUltimoAnio: number; tiene15: boolean }): CalcResult {
  const S = i.salarioDiario, Y = Math.floor(i.antiguedad), D = Math.floor(i.diasUltimoAnio);
  const agu = (AGUINALDO_MIN / DIAS_ANIO) * D * S;
  const dv = diasVacaciones(Y);
  const vac = (dv / DIAS_ANIO) * D * S;
  const pv = vac * PRIMA_VAC_PCT;
  const pa = i.tiene15 ? Math.min(S, UMA_DIARIA * 2) * PRIMA_ANT_DIAS * Y : 0;
  const items: CalcItem[] = [
    { name: "Aguinaldo proporcional", meta: `${D} × (15/365) × ${fmtMXN(S)}`, value: agu },
    { name: "Vacaciones proporcionales", meta: `${D} × (${dv}/365) × ${fmtMXN(S)}`, value: vac },
    { name: "Prima vacacional", meta: "25% sobre vacaciones", value: pv },
  ];
  if (i.tiene15) items.push({ name: "Prima de antigüedad", meta: `12 × ${Y} × ${fmtMXN(Math.min(S, UMA_DIARIA * 2))}`, value: pa });
  return { total: agu + vac + pv + pa, items, note: "Renuncia voluntaria. Con 15+ años se genera prima de antigüedad.", legal: "Arts. 85, 87, 76, 80 y 162 LFT" };
}

export function calcAguinaldo(i: { salarioDiario: number; diasAguinaldo: number; diasTrabajados: number; completo: boolean }): CalcResult {
  const S = i.salarioDiario, DA = i.diasAguinaldo, D = Math.floor(i.diasTrabajados);
  const total = i.completo ? DA * S : (DA / DIAS_ANIO) * D * S;
  return {
    total,
    items: [{ name: i.completo ? "Aguinaldo anual" : "Aguinaldo proporcional", meta: i.completo ? `${DA} × ${fmtMXN(S)}` : `${D} × (${DA}/365) × ${fmtMXN(S)}`, value: total }],
    note: "Irrenunciable. Mínimo 15 días. Pago antes del 20 de diciembre.",
    legal: "Art. 87 LFT",
  };
}

export function calcVacaciones(i: { salarioDiario: number; antiguedad: number }): CalcResult {
  const S = i.salarioDiario, Y = Math.floor(i.antiguedad), dv = diasVacaciones(Y);
  const mv = dv * S, pv = mv * PRIMA_VAC_PCT;
  return {
    total: mv + pv,
    items: [
      { name: "Vacaciones anuales", meta: `${dv} × ${fmtMXN(S)}`, value: mv },
      { name: "Prima vacacional", meta: `25% × ${fmtMXN(mv)}`, value: pv },
    ],
    note: "Reforma 2023: 12 días desde el primer año.",
    legal: "Arts. 76, 78, 79 y 80 LFT",
  };
}

export function calcHorasExtra(i: { salarioDiario: number; horasSemana: number }): CalcResult {
  const S = i.salarioDiario, H = i.horasSemana, sh = S / 8;
  const dobles = Math.min(H, 9), triples = Math.max(0, H - 9);
  const pD = dobles * sh * 2, pT = triples * sh * 3;
  return {
    total: pD + pT,
    items: [
      { name: "Horas extra dobles", meta: `${dobles} h × ${fmtMXN(sh)} × 2`, value: pD },
      { name: "Horas extra triples", meta: `${triples} h × ${fmtMXN(sh)} × 3`, value: pT },
    ],
    note: "Máx. 9 h extra/semana. Exceso se paga al triple.",
    legal: "Arts. 66, 67 y 68 LFT",
  };
}

export function calcPrimaAntiguedad(i: { salarioDiario: number; antiguedad: number }): CalcResult {
  const S = i.salarioDiario, Y = Math.floor(i.antiguedad);
  const st = Math.min(S, UMA_DIARIA * 2);
  const total = st * PRIMA_ANT_DIAS * Y;
  const conTope = S > UMA_DIARIA * 2;
  return {
    total,
    items: [{ name: "Prima de antigüedad", meta: `12 × ${Y} × ${fmtMXN(st)}${conTope ? " (tope 2 UMA)" : ""}`, value: total }],
    note: conTope ? `Tu salario excede 2 UMA (${fmtMXN(UMA_DIARIA * 2)}); se aplica tope.` : "Salario menor al tope de 2 UMA; se usa tu salario real.",
    legal: "Art. 162 LFT",
  };
}