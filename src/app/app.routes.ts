import { Routes } from '@angular/router';
import { DashboardComponent } from './feature/dashboard/dashboard.component/dashboard.component';
import { LoginComponent } from './feature/authentication/pages/login/login.component';

export const routes: Routes = [
  {
    path: 'login',
    component: LoginComponent,
  },
  {
    path: 'dashboard',
    component: DashboardComponent,
  },
];
