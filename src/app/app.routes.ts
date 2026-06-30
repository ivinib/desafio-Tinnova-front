import { Routes } from '@angular/router';
import { LoginComponent } from './pages/login/login';
// CORREÇÃO DOS IMPORTS: Ajustados os nomes das classes e os caminhos corretos com '.component'
import { VehicleListComponent } from './pages/vehicle-list/vehicle-list';
import { VehicleFormComponent } from './pages/vehicle-form/vehicle-form';
import { authGuard } from './core/guards/auth-guard';

export const routes: Routes = [
  { path: '', redirectTo: 'login', pathMatch: 'full' },
  
  { path: 'login', component: LoginComponent },
  
  { 
    path: 'veiculos', 
    component: VehicleListComponent, 
    canActivate: [authGuard] 
  },
  { 
    path: 'veiculos/novo', 
    component: VehicleFormComponent, 
    canActivate: [authGuard] 
  },
  { 
    path: 'veiculos/editar/:id', 
    component: VehicleFormComponent, 
    canActivate: [authGuard] 
  },
  { path: '**', redirectTo: 'login' }
];
