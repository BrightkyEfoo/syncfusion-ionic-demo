import { generateTransactions } from '../../data/generate-transactions';
import { groupByMonth, groupByProduct } from './aggregations';

describe('aggregations', () => {
  const rows = generateTransactions(5_000, 2025);
  const total = rows.reduce((sum, row) => sum + row.montant, 0);

  it('groups by month in chronological order without losing data', () => {
    const months = groupByMonth(rows);
    expect(months.length).toBe(36);
    expect(months[0].label).toBe('janv. 2023');
    expect(months[35].label).toBe('déc. 2025');
    expect(months.reduce((sum, month) => sum + month.montant, 0)).toBe(total);
    expect(months.reduce((sum, month) => sum + month.nombre, 0)).toBe(5_000);
  });

  it('groups by product without losing data', () => {
    const products = groupByProduct(rows);
    expect(products.length).toBe(4);
    expect(products.reduce((sum, product) => sum + product.montant, 0)).toBe(total);
  });

  it('handles an empty data set', () => {
    expect(groupByMonth([])).toEqual([]);
    expect(groupByProduct([]).every(({ part }) => part === '0 %')).toBe(true);
  });
});
