import { TestBed } from '@angular/core/testing';
import { TRANSACTION_COUNT } from './data.config';
import { TransactionService } from './transaction.service';

describe('TransactionService', () => {
  let service: TransactionService;

  beforeEach(() => (service = TestBed.inject(TransactionService)));

  it('uses the configured row count by default', () => {
    expect(service.rowCount()).toBe(TRANSACTION_COUNT);
  });

  it('generates the data once and keeps it in memory', () => {
    service.setRowCount(1_000);
    const first = service.transactions();
    expect(first.length).toBe(1_000);
    expect(service.transactions()).toBe(first);
  });

  it('regenerates the data when the row count changes', () => {
    service.setRowCount(100);
    const before = service.transactions();
    service.setRowCount(200);
    expect(service.transactions()).not.toBe(before);
    expect(service.transactions().length).toBe(200);
    expect(service.kpis().nombre).toBe(200);
  });

  it('computes the indicators', () => {
    service.setRowCount(1_000);
    let total = 0;
    for (const row of service.transactions()) total += row.montant;
    expect(service.kpis()).toEqual({
      nombre: 1_000,
      montantTotal: total,
      panierMoyen: Math.round(total / 1_000),
      regions: 6,
    });
  });

  it('handles an empty data set', () => {
    service.setRowCount(0);
    expect(service.kpis()).toEqual({ nombre: 0, montantTotal: 0, panierMoyen: 0, regions: 0 });
  });
});
