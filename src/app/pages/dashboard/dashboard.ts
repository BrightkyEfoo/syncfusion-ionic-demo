import { Component, computed, inject } from '@angular/core';
import {
  AccumulationChartModule,
  AccumulationDataLabelService,
  AccumulationLegendService,
  AccumulationTooltipService,
  CategoryService,
  ChartModule,
  ColumnSeriesService,
  LegendService,
  LineSeriesService,
  PieSeriesService,
  TooltipService,
} from '@syncfusion/ej2-angular-charts';
import { ThemeService } from '../../core/theme.service';
import { TransactionService } from '../../data/transaction.service';
import { groupByMonth, groupByProduct } from './aggregations';

const numberFormat = new Intl.NumberFormat('fr-FR');

@Component({
  selector: 'app-dashboard',
  imports: [AccumulationChartModule, ChartModule],
  providers: [
    AccumulationDataLabelService,
    AccumulationLegendService,
    AccumulationTooltipService,
    CategoryService,
    ColumnSeriesService,
    LegendService,
    LineSeriesService,
    PieSeriesService,
    TooltipService,
  ],
  templateUrl: './dashboard.html',
})
export class Dashboard {
  private readonly transactionService = inject(TransactionService);
  private readonly theme = inject(ThemeService);

  protected readonly chartTheme = computed(() =>
    this.theme.dark() ? 'Tailwind3Dark' : 'Tailwind3',
  );

  protected readonly cards = computed(() => {
    const { nombre, montantTotal, panierMoyen, regions } = this.transactionService.kpis();
    return [
      { label: 'Transactions', value: numberFormat.format(nombre) },
      { label: 'Montant total', value: `${numberFormat.format(montantTotal)} FCFA` },
      { label: 'Panier moyen', value: `${numberFormat.format(panierMoyen)} FCFA` },
      { label: 'Régions', value: numberFormat.format(regions) },
    ];
  });

  protected readonly months = computed(() => groupByMonth(this.transactionService.transactions()));
  protected readonly products = computed(() =>
    groupByProduct(this.transactionService.transactions()),
  );

  protected readonly xAxis = {
    valueType: 'Category' as const,
    majorGridLines: { width: 0 },
    labelIntersectAction: 'Rotate45' as const,
    interval: 3,
  };
  protected readonly yAxis = {
    title: 'Montant (millions FCFA)',
    minimum: 0,
    labelFormat: 'N0',
  };
  protected readonly axes = [
    {
      name: 'nombre',
      title: 'Nb transactions',
      opposedPosition: true,
      minimum: 0,
      labelFormat: 'N0',
      majorGridLines: { width: 0 },
    },
  ];
  protected readonly monthsInMillions = computed(() =>
    this.months().map((month) => ({ ...month, montant: Math.round(month.montant / 1_000_000) })),
  );
  protected readonly tooltip = { enable: true, shared: true };
  protected readonly donutTooltip = { enable: true, format: '${point.x} : ${point.y} FCFA' };
  protected readonly legend = { visible: true, position: 'Bottom' as const };
  protected readonly dataLabel = { visible: true, name: 'part', position: 'Outside' as const };
}
