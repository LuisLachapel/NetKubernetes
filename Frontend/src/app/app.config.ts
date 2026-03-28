import { ApplicationConfig, provideZoneChangeDetection } from '@angular/core';
import { provideRouter } from '@angular/router';
import { provideAnimations } from '@angular/platform-browser/animations';
import { routes } from './app.routes';

import { provideFirestore, getFirestore } from '@angular/fire/firestore';

import { provideStore } from '@ngrx/store';
import { provideEffects } from '@ngrx/effects';
import { provideStoreDevtools } from '@ngrx/store-devtools';

import { HTTP_INTERCEPTORS, provideHttpClient, withInterceptorsFromDi } from '@angular/common/http';

import { environment } from '@src/environments/environment';
import { reducers, effects } from './store';
import { NotificationService } from './services';
import * as fromUser from './store/user';
import { AuthInterceptor } from './auth-interceptor';
import { StoreModule } from '@ngrx/store';
import { SaveEffects } from './pages/property/store/save';

export const appConfig: ApplicationConfig = {
  providers: [
    {provide: HTTP_INTERCEPTORS, useClass: AuthInterceptor, multi: true},
    NotificationService,
    provideAnimations(),
    provideZoneChangeDetection({ eventCoalescing: true }),
    provideRouter(routes),

    provideHttpClient(withInterceptorsFromDi()),

    provideFirestore(() => getFirestore()),

    provideStore(reducers, {
      runtimeChecks: {
        strictActionImmutability: true,
        strictStateImmutability: true
      }
    }),

    

    provideEffects([
  fromUser.UserEffects,
  SaveEffects
]),

    ...(!environment.production
      ? [provideStoreDevtools({ maxAge: 50 })]
      : [])
  ]
};