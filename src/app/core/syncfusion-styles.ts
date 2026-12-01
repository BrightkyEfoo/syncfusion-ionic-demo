import { DOCUMENT, inject } from '@angular/core';
import { ResolveFn } from '@angular/router';

const LINK_ID = 'syncfusion-styles';

/**
 * Charge la feuille de style Syncfusion (une seule fois) avant d'afficher l'écran.
 * En cas d'échec, l'écran s'affiche quand même et une erreur est journalisée.
 */
export const syncfusionStylesResolver: ResolveFn<boolean> = () => {
  const document = inject(DOCUMENT);
  const existing = document.getElementById(LINK_ID);
  if (existing?.dataset['loaded']) {
    return true;
  }

  const link = existing ?? createLink(document);
  return new Promise<boolean>((resolve) => {
    link.addEventListener('load', () => resolve(true));
    link.addEventListener('error', () => resolve(false));
  });
};

function createLink(document: Document): HTMLLinkElement {
  const link = document.createElement('link');
  link.id = LINK_ID;
  link.rel = 'stylesheet';
  link.href = 'syncfusion.css';
  link.addEventListener('load', () => (link.dataset['loaded'] = 'true'));
  link.addEventListener('error', () => {
    console.error('Impossible de charger syncfusion.css');
    link.remove(); // permet une nouvelle tentative à la prochaine navigation
  });
  document.head.appendChild(link);
  return link;
}
