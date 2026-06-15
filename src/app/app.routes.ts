import { Routes } from '@angular/router';

export const routes: Routes = [
	{
		path: 'calculator',
		loadComponent: () => import('./pages/calculator/calculator.component').then(m => m.CalculatorComponent)
	}
,
  {
    path: '',
    pathMatch: 'full',
    loadComponent: () => import('./pages/home/home.component').then(m => m.HomeComponent)
  }
];
