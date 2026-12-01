import { Component, computed, inject, signal, viewChild } from '@angular/core';
import {
  BeforeExportEventArgs,
  CalculatedFieldService,
  ConditionalFormattingService,
  DisplayOption,
  EnginePopulatedEventArgs,
  ExcelExportService,
  FieldListService,
  GroupingBarService,
  PDFExportService,
  PivotChartService,
  PivotViewComponent,
  PivotViewModule,
  ToolbarItems,
  ToolbarService,
  VirtualScrollService,
} from '@syncfusion/ej2-angular-pivotview';
import type { ChartSettingsModel } from '@syncfusion/ej2-pivotview/src/pivotview/model/chartsettings-model';
import { ThemeService } from '../../core/theme.service';
import { ROW_COUNT_OPTIONS } from '../../data/data.config';
import { TransactionService } from '../../data/transaction.service';
import { DEFAULT_REPORT, createPivotSettings, formatCounts } from './pivot-settings';

import { extractReport, loadReport, saveReport } from './view-storage';

@Component({
  selector: 'app-analyse',
  imports: [PivotViewModule],
  // Sans son service, une option du Pivot est ignorée en silence.
  providers: [
    CalculatedFieldService,
    ConditionalFormattingService,
    ExcelExportService,
    FieldListService,
    GroupingBarService,
    PDFExportService,
    PivotChartService,
    ToolbarService,
    VirtualScrollService,
  ],
  templateUrl: './analyse.html',
})
export class Analyse {
  protected readonly rowCounts = ROW_COUNT_OPTIONS;
  protected readonly message = signal('');
  /** Durée du premier rendu du Pivot, en millisecondes. */
  protected readonly renderTime = signal<number | null>(null);

  /** Assez large pour afficher un montant de 11 chiffres sans le couper. */
  protected readonly gridSettings = { columnWidth: 160 };

  /** `Both` : la toolbar peut basculer entre la grille et le graphique. */
  protected readonly displayOption = { view: 'Both' } as DisplayOption;

  protected readonly toolbar: ToolbarItems[] = [
    'Grid',
    'Chart',
    'Export',
    'SubTotal',
    'GrandTotal',
    'ConditionalFormatting',
    'FieldList',
  ];

  private readonly transactionService = inject(TransactionService);
  private readonly theme = inject(ThemeService);
  private readonly pivot = viewChild(PivotViewComponent);
  private readonly report = signal(DEFAULT_REPORT);
  private renderStart: number | null = null;

  protected readonly rowCount = this.transactionService.rowCount;

  protected readonly settings = computed(() =>
    createPivotSettings(this.report(), this.transactionService.transactions()),
  );

  /** Le graphique est dessiné en SVG : son thème se règle ici, pas en CSS. */
  protected readonly chartSettings = computed<ChartSettingsModel>(() => ({
    theme: this.theme.dark() ? 'Tailwind3Dark' : 'Tailwind3',
  }));

  protected selectRowCount(event: Event): void {
    this.message.set('');
    this.renderTime.set(null);
    this.transactionService.setRowCount(Number((event.target as HTMLSelectElement).value));
  }

  /** `load` précède le calcul du Pivot : les données sont déjà générées. */
  protected onLoad(): void {
    this.renderStart = performance.now();
  }

  /** `dataBound` revient à chaque mise à jour : seul le premier est mesuré. */
  protected onDataBound(): void {
    if (this.renderStart === null) return;
    this.renderTime.set(Math.round(performance.now() - this.renderStart));
    this.renderStart = null;
  }

  protected saveView(): void {
    const pivot = this.pivot();
    if (!pivot) return;
    const saved = saveReport(extractReport(pivot.getPersistData(true)));
    this.message.set(saved ? 'Vue enregistrée.' : "Impossible d'enregistrer la vue.");
  }

  protected loadView(): void {
    const report = loadReport();
    if (report) this.report.set(report);
    this.message.set(report ? 'Vue chargée.' : 'Aucune vue enregistrée.');
  }

  protected onEnginePopulated(args: EnginePopulatedEventArgs): void {
    formatCounts(args.pivotValues);
  }

  /** La toolbar nomme le PDF « Export.pdf », puis l'export ajoute un second « .pdf ». */
  protected fixPdfFileName(args: BeforeExportEventArgs): void {
    if (args.pdfExportProperties) {
      args.fileName = 'Export';
    }
  }
}
