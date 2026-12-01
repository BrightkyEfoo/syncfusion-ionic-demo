import { Component } from '@angular/core';
import {
  AgendaService,
  DayService,
  DragAndDropService,
  MonthService,
  ResizeService,
  ScheduleModule,
  View,
  WeekService,
  WorkWeekService,
} from '@syncfusion/ej2-angular-schedule';
import { createEvents } from './events';

@Component({
  selector: 'app-planning',
  imports: [ScheduleModule],
  providers: [
    AgendaService,
    DayService,
    DragAndDropService,
    MonthService,
    ResizeService,
    WeekService,
    WorkWeekService,
  ],
  templateUrl: './planning.html',
})
export class Planning {
  protected readonly today = new Date();
  protected readonly views: View[] = ['Day', 'Week', 'WorkWeek', 'Month', 'Agenda'];
  protected readonly eventSettings = { dataSource: createEvents(this.today) };
}
