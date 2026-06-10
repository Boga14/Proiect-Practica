import { Routes } from '@angular/router';
import { PerifericeComponent } from './components/periferice/periferice.component';
import { ProdusComponent } from './components/produs/produs';
import { LoginComponent } from './components/login/login.component';
import { RegisterComponent } from './components/register/register.component';

export const routes: Routes = [
  { path: '', component: PerifericeComponent },
  { path: 'produs/:id', component: ProdusComponent },
  { path: 'login', component: LoginComponent },
  { path: 'register', component: RegisterComponent }
];