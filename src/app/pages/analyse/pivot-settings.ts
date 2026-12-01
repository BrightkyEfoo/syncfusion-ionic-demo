import type { DataSourceSettingsModel } from '@syncfusion/ej2-pivotview/src/model/datasourcesettings-model';
import { Internationalization } from '@syncfusion/ej2-base';
import type { PivotReport } from './view-storage';
import type { Transaction } from '../../data/transaction.model';

/** Montant (FCFA) au-delà duquel une cellule est mise en vert. */
export const SEUIL_MONTANT = 1_000_000_000;

/** Rapport affiché par défaut : montants et nombre de transactions par région et par période. */
export const DEFAULT_REPORT: PivotReport = {
  rows: [
    { name: 'region', caption: 'Région' },
    { name: 'produit', caption: 'Produit' },
  ],
  columns: [
    { name: 'annee', caption: 'Année' },
    { name: 'trimestre', caption: 'Trimestre' },
  ],
  values: [
    { name: 'montant', caption: 'Montant (FCFA)', type: 'Sum' },
    { name: 'id', caption: 'Nb transactions', type: 'Count' },
  ],
  // Libellés des champs absents du rapport par défaut, visibles dans la field list.
  fieldMapping: [
    { name: 'date', caption: 'Date' },
    { name: 'mois', caption: 'Mois' },
    { name: 'canal', caption: 'Canal' },
    { name: 'statut', caption: 'Statut' },
  ],
  conditionalFormatSettings: [
    {
      measure: 'montant',
      conditions: 'GreaterThan',
      value1: SEUIL_MONTANT,
      style: {
        backgroundColor: '#bbf7d0',
        color: '#14532d',
        fontFamily: 'Inter',
        fontSize: '14px',
      },
      applyGrandTotals: false,
    },
  ],
  formatSettings: [
    { name: 'montant', format: 'N0' },
    { name: 'id', format: 'N0' },
  ],
};

/** Associe un rapport aux données. */
export function createPivotSettings(
  report: PivotReport,
  transactions: Transaction[],
): DataSourceSettingsModel {
  return {
    ...report,
    dataSource: transactions as object[] as DataSourceSettingsModel['dataSource'],
  };
}

const intl = new Internationalization();

interface PivotCell {
  axis?: string;
  actualText?: string | number;
  formattedText?: string;
  value?: number;
}

/**
 * Syncfusion formate les comptages dans la langue du navigateur : on impose le N0 français.
 * À l'écran les cellules sont rangées par ligne ; à l'export, un niveau plus bas.
 */
export function formatCounts(node: unknown): void {
  if (!node || typeof node !== 'object') return;
  const cell = node as PivotCell;
  if (cell.axis === undefined) {
    Object.values(node).forEach(formatCounts);
  } else if (cell.axis === 'value' && cell.actualText === 'id' && cell.formattedText) {
    cell.formattedText = intl.formatNumber(cell.value ?? 0, { format: 'N0' });
  }
}
