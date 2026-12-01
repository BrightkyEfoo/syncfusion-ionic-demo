import { generateTransactions } from './generate-transactions';
import { CANAUX, PRODUITS, REGIONS, STATUTS, Transaction } from './transaction.model';

describe('generateTransactions', () => {
  const rows = generateTransactions(20_000, 2025);
  const share = (match: (row: Transaction) => boolean) => rows.filter(match).length / rows.length;

  it('generates the requested number of rows with sequential ids', () => {
    expect(rows.length).toBe(20_000);
    expect(rows.every((row, index) => row.id === index + 1)).toBe(true);
    expect(generateTransactions(0, 2025)).toEqual([]);
  });

  it('is deterministic for a given seed', () => {
    expect(generateTransactions(500, 7)).toEqual(generateTransactions(500, 7));
    expect(generateTransactions(500, 7)).not.toEqual(generateTransactions(500, 8));
  });

  it('keeps the reference data stable', () => {
    const { annee, mois, region, produit, canal, montant, statut } = rows[9_999];
    expect({ annee, mois, region, produit, canal, montant, statut }).toMatchInlineSnapshot(`
      {
        "annee": 2024,
        "canal": "Mobile",
        "mois": 9,
        "montant": 4795,
        "produit": "Virement",
        "region": "Centre",
        "statut": "Validée",
      }
    `);
  });

  it('sorts rows by date and stays within 2023-2025', () => {
    expect(rows.every((row, i) => i === 0 || rows[i - 1].date <= row.date)).toBe(true);
    expect(new Set(rows.map((row) => row.annee))).toEqual(new Set([2023, 2024, 2025]));
  });

  it('derives year, month and quarter from the date', () => {
    for (const { date, annee, mois, trimestre } of rows) {
      expect(annee).toBe(date.getFullYear());
      expect(mois).toBe(date.getMonth() + 1);
      expect(trimestre).toBe(`T${Math.floor(date.getMonth() / 3) + 1}`);
    }
  });

  it('uses every allowed value and nothing else', () => {
    expect(new Set(rows.map((row) => row.region))).toEqual(new Set(REGIONS));
    expect(new Set(rows.map((row) => row.produit))).toEqual(new Set(PRODUITS));
    expect(new Set(rows.map((row) => row.canal))).toEqual(new Set(CANAUX));
    expect(new Set(rows.map((row) => row.statut))).toEqual(new Set(STATUTS));
  });

  it('keeps amounts as integers between 500 and 2 000 000', () => {
    expect(rows.every(({ montant }) => Number.isInteger(montant))).toBe(true);
    expect(rows.every(({ montant }) => montant >= 500 && montant <= 2_000_000)).toBe(true);
  });

  it('follows the expected distributions', () => {
    expect(share((row) => row.statut === 'Validée')).toBeCloseTo(0.9, 1);
    expect(share((row) => row.produit === 'Mobile Money')).toBeCloseTo(0.48, 1);
    expect(share((row) => row.region === 'Littoral')).toBeCloseTo(0.32, 1);
  });
});
