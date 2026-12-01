import { TestBed } from '@angular/core/testing';
import { ActivatedRouteSnapshot, RouterStateSnapshot } from '@angular/router';
import { syncfusionStylesResolver } from './syncfusion-styles';

const links = () => document.querySelectorAll<HTMLLinkElement>('#syncfusion-styles');
const run = () =>
  TestBed.runInInjectionContext(() =>
    syncfusionStylesResolver({} as ActivatedRouteSnapshot, {} as RouterStateSnapshot),
  );

describe('syncfusionStylesResolver', () => {
  afterEach(() => {
    links().forEach((link) => link.remove());
    vi.restoreAllMocks();
  });

  it('waits for the stylesheet and adds it only once', async () => {
    const result = run();
    links()[0].dispatchEvent(new Event('load'));

    expect(await result).toBe(true);
    expect(run()).toBe(true);
    expect(links().length).toBe(1);
  });

  it('keeps waiting when a second navigation starts during loading', async () => {
    let ready = false;
    const first = run();
    const second = Promise.resolve(run()).then(() => (ready = true));
    await Promise.resolve();
    expect(ready).toBe(false);

    links()[0].dispatchEvent(new Event('load'));
    await Promise.all([first, second]);
    expect(ready).toBe(true);
    expect(links().length).toBe(1);
  });

  it('does not block navigation when the stylesheet fails to load', async () => {
    vi.spyOn(console, 'error').mockImplementation(() => undefined);
    const result = run();
    links()[0].dispatchEvent(new Event('error'));

    expect(await result).toBe(false);
    expect(links().length).toBe(0);
  });
});
