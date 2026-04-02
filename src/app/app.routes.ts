import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    loadComponent: () => import('./home/home.component').then(m => m.HomeComponent),
  },
  {
    path: 'employees',
    loadComponent: () => import('./employee/employee-list.component').then(m => m.EmployeeListComponent),
  },
  {
    path: 'employees/add',
    loadComponent: () => import('./employee/employee-form.component').then(m => m.EmployeeFormComponent),
  },
  {
    path: 'employees/edit/:id',
    loadComponent: () => import('./employee/employee-form.component').then(m => m.EmployeeFormComponent),
  },
  {
    path: '**',
    redirectTo: '',
  },
];
