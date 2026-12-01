import { TestBed } from '@angular/core/testing';
import { ThemeService } from './theme.service';

describe('ThemeService', () => {
  const root = document.documentElement;
  let store: Map<string, string>;

  beforeEach(() => {
    // Stockage en mémoire : le localStorage natif de Node masque celui de jsdom.
    store = new Map();
    vi.stubGlobal('localStorage', {
      getItem: (key: string) => store.get(key) ?? null,
      setItem: (key: string, value: string) => store.set(key, value),
    });
    root.classList.remove('e-dark-mode');
  });

  afterEach(() => vi.unstubAllGlobals());

  it('starts in light mode', () => {
    const theme = TestBed.inject(ThemeService);
    TestBed.tick();
    expect(theme.dark()).toBe(false);
    expect(root.classList.contains('e-dark-mode')).toBe(false);
  });

  it('toggles the shared class and remembers the choice', () => {
    const theme = TestBed.inject(ThemeService);
    theme.toggle();
    TestBed.tick();
    expect(root.classList.contains('e-dark-mode')).toBe(true);
    expect(store.get('isnov-theme')).toBe('dark');
  });

  it('restores the stored theme', () => {
    store.set('isnov-theme', 'dark');
    expect(TestBed.inject(ThemeService).dark()).toBe(true);
  });

  it('still works when storage is blocked', () => {
    const blocked = () => {
      throw new Error('blocked');
    };
    vi.stubGlobal('localStorage', { getItem: blocked, setItem: blocked });
    const theme = TestBed.inject(ThemeService);
    theme.toggle();
    TestBed.tick();
    expect(root.classList.contains('e-dark-mode')).toBe(true);
  });
});
