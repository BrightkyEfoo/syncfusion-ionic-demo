import { ResolveFn } from '@angular/router';

/** Charge le français dans un chunk lazy. En cas d'échec, les composants restent en anglais. */
export const syncfusionLocaleResolver: ResolveFn<boolean> = async () => {
  try {
    const { registerFrench } = await import('./syncfusion-french');
    registerFrench();
    return true;
  } catch (error) {
    console.error('Impossible de charger la traduction française', error);
    return false;
  }
};
