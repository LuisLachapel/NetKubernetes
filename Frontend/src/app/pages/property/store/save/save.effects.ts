import { Injectable, inject } from "@angular/core";
import { Router } from "@angular/router";
import { NotificationService } from "@app/services";
import { HttpClient } from "@angular/common/http";
import { catchError, map, switchMap, tap, of, delay } from "rxjs";
import { Actions, createEffect, ofType } from '@ngrx/effects';
import * as fromActions from './save.actions';
import { PropertyCreateRequest, PropertyResponse } from './save.models';
import { environment } from '@src/environments/environment';

@Injectable()
export class SaveEffects {

  private actions$ = inject(Actions);
  private httpClient = inject(HttpClient);
  private router = inject(Router);
  private notification = inject(NotificationService);


  read = createEffect(() =>
    this.actions$.pipe(
      ofType(fromActions.Types.READ),
      switchMap(() =>
        this.httpClient.get<PropertyResponse[]>(`${environment.url}api/Property`)
       .pipe(
        delay(1000),
        map((property: PropertyResponse[]) => new fromActions.ReadSuccess(property)),
        catchError(err => of(new fromActions.ReadError(err.message)))
       )
      )
    )
  );


  create = createEffect(() =>
    this.actions$.pipe(
      ofType(fromActions.Types.CREATE),
      map((action: any) => action.property),
      switchMap((request: PropertyCreateRequest) =>
        this.httpClient.post<PropertyResponse>(`${environment.url}api/Property`, request)
          .pipe(
            delay(1000),
            tap(() => {
              this.router.navigate(['inmueble/lista']);
            }),
            map(property => new fromActions.CreateSuccess(property)),
            catchError(err => {
              this.notification.error(`Errores guardando el inmueble: ${err.message}`);
              return of(new fromActions.CreateError(err.message));
            })
          )
      )
    )
  );
}