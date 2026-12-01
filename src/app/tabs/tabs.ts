import { Component } from '@angular/core';
import { IonIcon, IonLabel, IonTabBar, IonTabButton, IonTabs } from '@ionic/angular';
import { addIcons } from 'ionicons';
import { calendarOutline, gridOutline, listOutline, statsChartOutline } from 'ionicons/icons';

@Component({
  selector: 'app-tabs',
  imports: [IonIcon, IonLabel, IonTabBar, IonTabButton, IonTabs],
  template: `<ion-tabs>
    <ion-tab-bar slot="bottom">
      <ion-tab-button tab="dashboard"
        ><ion-icon name="grid-outline" /><ion-label>Accueil</ion-label></ion-tab-button
      >
      <ion-tab-button tab="transactions"
        ><ion-icon name="list-outline" /><ion-label>Transactions</ion-label></ion-tab-button
      >
      <ion-tab-button tab="analyse"
        ><ion-icon name="stats-chart-outline" /><ion-label>Analyse</ion-label></ion-tab-button
      >
      <ion-tab-button tab="planning"
        ><ion-icon name="calendar-outline" /><ion-label>Planning</ion-label></ion-tab-button
      >
    </ion-tab-bar>
  </ion-tabs>`,
})
export class Tabs {
  constructor() {
    addIcons({ calendarOutline, gridOutline, listOutline, statsChartOutline });
  }
}
