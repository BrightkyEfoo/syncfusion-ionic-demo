import { L10n, loadCldr, setCulture } from '@syncfusion/ej2-base';
import translations from '@syncfusion/ej2-locale/src/fr.json';
import gregorian from './cldr/ca-gregorian.json';
import numberingSystems from './cldr/numberingSystems.json';
// Séparateur de milliers remplacé par U+00A0 : les polices PDF de base ignorent U+202F.
import numbers from './cldr/numbers.json';
import timeZoneNames from './cldr/timeZoneNames.json';

const fr = {
  ...translations.fr,
  // Traductions officielles maladroites, corrigées.
  pivotview: { ...translations.fr.pivotview, grandTotal: 'Total général', Count: 'Nombre' },
  pivotfieldlist: { ...translations.fr.pivotfieldlist, Count: 'Nombre' },
};

/** Textes, nombres et dates en français pour tous les composants Syncfusion. */
export function registerFrench(): void {
  L10n.load({ fr });
  loadCldr(numberingSystems, gregorian, numbers, timeZoneNames);
  setCulture('fr');
}
