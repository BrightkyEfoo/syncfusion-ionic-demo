import { PRODUITS, Transaction } from '../../data/transaction.model';

const MOIS = [
  'janv.',
  'févr.',
  'mars',
  'avr.',
  'mai',
  'juin',
  'juil.',
  'août',
  'sept.',
  'oct.',
  'nov.',
  'déc.',
];

/** Montant et nombre de transactions par mois, dans l'ordre chronologique. */
export function groupByMonth(rows: Transaction[]) {
  const months = new Map<number, { label: string; montant: number; nombre: number }>();
  for (const { annee, mois, montant } of rows) {
    const key = annee * 100 + mois;
    const month = months.get(key) ?? { label: `${MOIS[mois - 1]} ${annee}`, montant: 0, nombre: 0 };
    month.montant += montant;
    month.nombre += 1;
    months.set(key, month);
  }
  return [...months].sort(([a], [b]) => a - b).map(([, month]) => month);
}

/** Montant par produit et part du total, en pourcentage. */
export function groupByProduct(rows: Transaction[]) {
  const total = rows.reduce((sum, row) => sum + row.montant, 0);
  return PRODUITS.map((produit) => {
    const montant = rows.reduce((sum, row) => sum + (row.produit === produit ? row.montant : 0), 0);
    return { produit, montant, part: `${total ? Math.round((montant / total) * 100) : 0} %` };
  });
}
