import { ModuleWithProviders, NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { NotificationService } from './notification.service';
import { NotificationComponent } from './components';
import {MatSnackBarModule} from '@angular/material/snack-bar';

@NgModule({
  declarations: [],
  imports: [
    CommonModule,
    NotificationComponent,
    MatSnackBarModule
  ]
})
export class NotificationModule { 
  static forRoot(): ModuleWithProviders<NotificationModule>{
    return{
      ngModule: NotificationModule,
      providers: [
        NotificationService
      ]
    }
  }
}
