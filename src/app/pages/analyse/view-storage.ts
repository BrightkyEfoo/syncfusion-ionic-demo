import type { DataSourceSettingsModel } from '@syncfusion/ej2-pivotview/src/model/datasourcesettings-model';

const STORAGE_KEY = 'isnov-pivot-view';

/** Rapport du Pivot sans ses données : 100 000 lignes dépasseraient le quota de localStorage. */
export type PivotReport = Omit<DataSourceSettingsModel, 'dataSource'>;

export function extractReport(persistData: string): PivotReport {
  const { dataSource: _, ...report } = JSON.parse(persistData).dataSourceSettings;
  return report;
}

export function saveReport(report: PivotReport): boolean {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(report));
    return true;
  } catch {
    return false;
  }
}

/** Renvoie `null` si aucune vue n'est enregistrée ou si elle est illisible. */
export function loadReport(): PivotReport | null {
  try {
    const report: unknown = JSON.parse(localStorage.getItem(STORAGE_KEY) ?? 'null');
    const valid = typeof report === 'object' && report !== null && 'rows' in report;
    return valid ? (report as PivotReport) : null;
  } catch {
    return null;
  }
}
