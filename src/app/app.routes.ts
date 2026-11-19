import { Routes } from '@angular/router';
import { Label } from './label/label';
import { Foods } from './foods/foods';
import { Myths } from './myths/myths';
import { Saved } from './saved/saved';

export const routes: Routes = [
  { path: '', redirectTo: 'scan', pathMatch: 'full' },
  { path: 'scan', component: Label, title: 'Scan a label · LabelLens' },
  { path: 'foods', component: Foods, title: 'Food database · LabelLens' },
  { path: 'myths', component: Myths, title: 'Myths vs facts · LabelLens' },
  { path: 'saved', component: Saved, title: 'Saved labels · LabelLens' },
  { path: '**', redirectTo: 'scan' }
];
