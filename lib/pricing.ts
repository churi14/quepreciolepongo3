// Precio de venta que cubre el costo base y deja el margen pedido, sabiendo que
// comisiones, impuestos y ganancia se calculan como % de ese mismo precio.
// Devuelve null si entre tasa y margen se llevan el 100% o más del precio.
export function calculatePrice(baseCost: number, sellingRate: number, margin: number): number | null {
  const remaining = 1 - sellingRate - margin;
  if (remaining <= 0.000001) return null;
  // Redondeo hacia arriba al peso (el -1e-6 evita subir $1 por errores de coma flotante)
  return Math.max(0, Math.ceil(baseCost / remaining - 1e-6));
}
