import { Routes } from '@angular/router';

export const routes: Routes = [
  { path: '', redirectTo: 'scan', pathMatch: 'full' },
  {
    path: 'scan',
    loadComponent: () => import('./label/label').then((m) => m.Label),
    title: 'Scan a label · LabelLens',
  },
  {
    path: 'foods',
    loadComponent: () => import('./foods/foods').then((m) => m.Foods),
    title: 'Food database · LabelLens',
  },
  {
    path: 'myths',
    loadComponent: () => import('./myths/myths').then((m) => m.Myths),
    title: 'Myths vs facts · LabelLens',
  },
  {
    path: 'saved',
    loadComponent: () => import('./saved/saved').then((m) => m.Saved),
    title: 'Saved labels · LabelLens',
  },
  { path: '**', redirectTo: 'scan' },
];
