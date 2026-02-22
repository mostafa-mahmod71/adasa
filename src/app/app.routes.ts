import { Routes } from '@angular/router';
import { Home } from './home/home';
import { Modawana } from './modawana/modawana';
import { About } from './about/about';

export const routes: Routes = [
  { path: '', redirectTo: 'home', pathMatch: 'full' },
  { path: 'home', component: Home, title: 'home page' },
  { path: 'modawana', component: Modawana, title: 'modawana' },
  { path: 'about', component: About, title: 'about' },
  { path: '**', redirectTo: 'home', pathMatch: 'full' },
];
