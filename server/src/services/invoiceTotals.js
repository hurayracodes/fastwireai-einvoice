export function calculateTotals(items) {
  const netByRate = new Map();
  const lines = items.map((item) => {
    const netCents = Math.round(item.quantity * item.unitPriceCents);
    netByRate.set(item.vatRate, (netByRate.get(item.vatRate) || 0) + netCents);
    return { ...item, netCents };
  });

  let subtotalCents = 0;
  let vatCents = 0;
  for (const [rate, net] of netByRate) {
    subtotalCents += net;
    vatCents += Math.round((net * rate) / 100);
  }
  return { items: lines, subtotalCents, vatCents, totalCents: subtotalCents + vatCents };
}