import { DOCUMENT, Injectable, effect, inject, signal } from '@angular/core';

const STORAGE_KEY = 'isnov-theme';

/** Thème clair/sombre : la classe `e-dark-mode` pilote à la fois Syncfusion et Tailwind. */
@Injectable({ providedIn: 'root' })
export class ThemeService {
  private readonly document = inject(DOCUMENT);
  private readonly darkState = signal(readStoredTheme() === 'dark');

  readonly dark = this.darkState.asReadonly();

  constructor() {
    effect(() => {
      const dark = this.darkState();
      this.document.documentElement.classList.toggle('e-dark-mode', dark);
      storeTheme(dark ? 'dark' : 'light');
    });
  }

  toggle(): void {
    this.darkState.update((dark) => !dark);
  }
}

// localStorage peut être bloqué par le navigateur : le thème fonctionne alors sans mémoire.
function readStoredTheme(): string | null {
  try {
    return localStorage.getItem(STORAGE_KEY);
  } catch {
    console.warn('Impossible de lire le thème stocké dans localStorage');
    return null;
  }
}

function storeTheme(theme: string): void {
  try {
    localStorage.setItem(STORAGE_KEY, theme);
  } catch {
    console.warn('Impossible de stocker le thème dans localStorage');
    // rien à faire
  }
}
