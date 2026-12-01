import { Component, inject, viewChild } from '@angular/core';
import {
  ExcelExportService,
  FilterService,
  GridComponent,
  GridModule,
  PageService,
  ResizeService,
  SearchService,
  SortService,
  ToolbarService,
} from '@syncfusion/ej2-angular-grids';
import type { ClickEventArgs } from '@syncfusion/ej2-navigations';
import { Statut } from '../../data/transaction.model';
import { TransactionService } from '../../data/transaction.service';

@Component({
  selector: 'app-transactions',
  imports: [GridModule],
  providers: [
    ExcelExportService,
    FilterService,
    PageService,
    ResizeService,
    SearchService,
    SortService,
    ToolbarService,
  ],
  templateUrl: './transactions.html',
})
export class Transactions {
  private readonly grid = viewChild.required(GridComponent);

  protected readonly transactions = inject(TransactionService).transactions;
  protected readonly toolbar = ['Search', 'ExcelExport'];
  protected readonly pageSettings = { pageSize: 12, pageSizes: [12, 25, 50, 100] };
  protected readonly filterSettings = { type: 'Excel' as const };
  protected readonly dateFormat = { type: 'date', format: 'dd/MM/yyyy' };

  private readonly badges: Record<Statut, string> = {
    Validée: 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-100',
    'En attente': 'bg-amber-100 text-amber-800 dark:bg-amber-900 dark:text-amber-100',
    Rejetée: 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-100',
  };

  protected badge(statut: Statut): string {
    return this.badges[statut];
  }

  protected onToolbarClick(args: ClickEventArgs): void {
    if (args.item.id?.endsWith('_excelexport')) {
      this.grid().excelExport({ fileName: 'transactions.xlsx' });
    }
  }
}
