import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { PropertyRoutingModule } from './property-routing.module';
import { reducers, effects } from './store';
import { provideState } from '@ngrx/store';
import { provideEffects } from '@ngrx/effects';
import { SaveEffects } from './store/save';


@NgModule({
  declarations: [],
  imports: [
    CommonModule,
    PropertyRoutingModule,
  
  ],
  providers: [
    provideState('property', reducers),
    //provideEffects(SaveEffects)
  ]
})
export class PropertyModule { }
