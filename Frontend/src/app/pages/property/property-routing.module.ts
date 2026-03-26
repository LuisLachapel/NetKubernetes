import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { AuthGuard } from '@app/guards/auth/auth.guard';

const routes: Routes = [
  {
    path: 'nuevo',
    loadChildren: () => import('./pages/new-property/new-property.module').then(m => m.NewPropertyModule),
    canActivate: [AuthGuard]
  },
  {
    path: 'lista',
    loadChildren: () => import('./pages/list-property/list-property.module').then(m => m.ListPropertyModule),
    canActivate: [AuthGuard]
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class PropertyRoutingModule { }
