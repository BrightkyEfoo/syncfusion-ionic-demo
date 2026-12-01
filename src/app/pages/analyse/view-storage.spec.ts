import { extractReport, loadReport, saveReport } from './view-storage';

describe('view-storage', () => {
  let store: Map<string, string>;

  beforeEach(() => {
    store = new Map();
    vi.stubGlobal('localStorage', {
      getItem: (key: string) => store.get(key) ?? null,
      setItem: (key: string, value: string) => store.set(key, value),
    });
  });

  afterEach(() => vi.unstubAllGlobals());

  it('removes the data from the report', () => {
    const data = JSON.stringify({ dataSourceSettings: { dataSource: [1, 2], rows: [] } });
    expect(extractReport(data)).toEqual({ rows: [] });
  });

  it('restores a saved report', () => {
    expect(saveReport({ rows: [{ name: 'region' }] })).toBe(true);
    expect(loadReport()).toEqual({ rows: [{ name: 'region' }] });
  });

  it.each([undefined, '{broken', '42', '{}'])('ignores a missing or invalid view (%s)', (raw) => {
    if (raw !== undefined) store.set('isnov-pivot-view', raw);
    expect(loadReport()).toBeNull();
  });

  it('reports a storage failure', () => {
    vi.stubGlobal('localStorage', {
      setItem: () => {
        throw new Error('quota');
      },
    });
    expect(saveReport({ rows: [] })).toBe(false);
  });
});
