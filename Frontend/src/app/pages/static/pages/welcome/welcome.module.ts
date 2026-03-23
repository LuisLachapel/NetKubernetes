import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { WelcomeRoutingModule } from './welcome-routing.module';
import { WelcomeComponent } from './welcome.component';

@NgModule({
  declarations: [],
  imports: [
    CommonModule,
    WelcomeRoutingModule,
    WelcomeComponent,
    
  ]
})
export class WelcomeModule { }
