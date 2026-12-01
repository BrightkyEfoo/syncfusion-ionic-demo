import { Routes } from '@angular/router';
import { syncfusionLocaleResolver } from './core/syncfusion-locale';
import { syncfusionStylesResolver } from './core/syncfusion-styles';

export const routes: Routes = [
  {
    path: '',
    resolve: { styles: syncfusionStylesResolver, locale: syncfusionLocaleResolver },
    loadComponent: () => import('./tabs/tabs').then((m) => m.Tabs),
    children: [
      { path: '', pathMatch: 'full', redirectTo: 'dashboard' },
      ...['dashboard', 'transactions', 'analyse', 'planning'].map((path) => ({
        path,
        loadComponent: () => import('./shared/page-shell/pages').then((m) => m.PAGES[path]),
      })),
    ],
  },
  { path: '**', redirectTo: 'dashboard' },
];
