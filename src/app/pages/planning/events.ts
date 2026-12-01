/** Rendez-vous fictifs placés dans la semaine de `reference`, pour être toujours visibles. */
export function createEvents(reference: Date) {
  const monday = new Date(reference);
  monday.setHours(0, 0, 0, 0);
  monday.setDate(monday.getDate() - ((monday.getDay() + 6) % 7));

  const at = (day: number, hour: number, minute = 0) =>
    new Date(monday.getFullYear(), monday.getMonth(), monday.getDate() + day, hour, minute);

  return [
    { Id: 1, Subject: 'Point hebdomadaire', StartTime: at(0, 9), EndTime: at(0, 10) },
    { Id: 2, Subject: 'Revue des rejets', StartTime: at(1, 10, 30), EndTime: at(1, 12) },
    { Id: 3, Subject: 'Démo Syncfusion', StartTime: at(2, 14), EndTime: at(2, 15, 30) },
    { Id: 4, Subject: 'Comité régional Littoral', StartTime: at(3, 9), EndTime: at(3, 11) },
    { Id: 5, Subject: 'Clôture de la semaine', StartTime: at(4, 16), EndTime: at(4, 17) },
  ];
}
