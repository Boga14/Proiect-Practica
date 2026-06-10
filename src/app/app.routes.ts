import { Routes } from '@angular/router';
import { PerifericeComponent } from './components/periferice/periferice.component';
import { ProdusComponent } from './components/produs/produs';

export const routes: Routes = [
  { path: '', component: PerifericeComponent },
  { path: 'produs/:id', component: ProdusComponent }
];