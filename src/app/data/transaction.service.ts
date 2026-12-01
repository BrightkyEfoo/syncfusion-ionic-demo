import { Injectable, computed, signal } from '@angular/core';
import { DATA_SEED, TRANSACTION_COUNT } from './data.config';
import { generateTransactions } from './generate-transactions';

@Injectable({ providedIn: 'root' })
export class TransactionService {
  private readonly rowCountState = signal(TRANSACTION_COUNT);

  readonly rowCount = this.rowCountState.asReadonly();

  /** Généré à la première lecture, puis gardé en mémoire tant que `rowCount` ne change pas. */
  readonly transactions = computed(() => generateTransactions(this.rowCountState(), DATA_SEED));

  /** Indicateurs du tableau de bord, tous statuts confondus. */
  readonly kpis = computed(() => {
    const rows = this.transactions();
    const montantTotal = rows.reduce((sum, row) => sum + row.montant, 0);
    return {
      nombre: rows.length,
      montantTotal,
      panierMoyen: rows.length ? Math.round(montantTotal / rows.length) : 0,
      regions: new Set(rows.map((row) => row.region)).size,
    };
  });

  setRowCount(count: number): void {
    this.rowCountState.set(count);
  }
}
