import { Component, Type } from '@angular/core';
import { IonContent, IonHeader, IonTitle, IonToolbar } from '@ionic/angular';
import { Analyse } from '../../pages/analyse/analyse';
import { Dashboard } from '../../pages/dashboard/dashboard';
import { Planning } from '../../pages/planning/planning';
import { Transactions } from '../../pages/transactions/transactions';

@Component({
  selector: 'app-dashboard-page',
  imports: [IonContent, IonHeader, IonTitle, IonToolbar, Dashboard],
  template: `<ion-header>
      <ion-toolbar color="primary"><ion-title>Tableau de bord</ion-title></ion-toolbar>
    </ion-header>
    <ion-content><app-dashboard /></ion-content>`,
})
class DashboardPage {}

@Component({
  selector: 'app-transactions-page',
  imports: [IonContent, IonHeader, IonTitle, IonToolbar, Transactions],
  template: `<ion-header>
      <ion-toolbar color="primary"><ion-title>Transactions</ion-title></ion-toolbar>
    </ion-header>
    <ion-content><app-transactions /></ion-content>`,
})
class TransactionsPage {}

@Component({
  selector: 'app-analyse-page',
  imports: [IonContent, IonHeader, IonTitle, IonToolbar, Analyse],
  template: `<ion-header>
      <ion-toolbar color="primary"><ion-title>Analyse</ion-title></ion-toolbar>
    </ion-header>
    <ion-content><app-analyse /></ion-content>`,
})
class AnalysePage {}

@Component({
  selector: 'app-planning-page',
  imports: [IonContent, IonHeader, IonTitle, IonToolbar, Planning],
  template: `<ion-header>
      <ion-toolbar color="primary"><ion-title>Planning</ion-title></ion-toolbar>
    </ion-header>
    <ion-content><app-planning /></ion-content>`,
})
class PlanningPage {}

export const PAGES: Record<string, Type<unknown>> = {
  dashboard: DashboardPage,
  transactions: TransactionsPage,
  analyse: AnalysePage,
  planning: PlanningPage,
};
