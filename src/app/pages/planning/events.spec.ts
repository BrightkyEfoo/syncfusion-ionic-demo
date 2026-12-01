import { createEvents } from './events';

describe('createEvents', () => {
  it.each(['2025-06-02', '2025-06-04', '2025-06-08'])('stays in the week of %s', (day) => {
    const events = createEvents(new Date(`${day}T12:00:00`));
    expect(events[0].StartTime).toEqual(new Date(2025, 5, 2, 9));
    expect(events.every((event) => event.StartTime < event.EndTime)).toBe(true);
  });
});
