import { Injectable } from "@angular/core";
import { Router } from "@angular/router";
import { NotificationService } from "@app/services";
import { Actions, createEffect, ofType } from '@ngrx/effects';
import * as fromActions from './user.actions';
import { HttpClient } from "@angular/common/http";
import { catchError, map, switchMap, tap,of } from "rxjs";
import { UserResponse } from "./user.models";
import { environment } from "@src/environments/environment";



@Injectable()
export class UserEffects {

  signUpEmail$!: any;
  signInEmail$!: any;
  Init$!: any;

  constructor(
    private httpClient: HttpClient,
    private actions$: Actions,
    private notification: NotificationService,
    private router: Router
  ) {
    console.log('Actions$', this.actions$);

    this.signUpEmail$ = createEffect(() =>
      this.actions$.pipe(
        ofType(fromActions.Types.SIGN_UP_EMAIL),
        map((action: fromActions.SignUpEmail) => action.user),
        switchMap(userData =>
          this.httpClient.post<UserResponse>(`${environment.url}api/User/register`, userData).pipe(
            tap((response: UserResponse) => {
              localStorage.setItem('token', JSON.stringify(response.token));
              this.router.navigate(['/']);
            }),
            map((response: UserResponse) =>
              new fromActions.SignUpEmailSuccess(response.email, response || null)
            ),
            catchError(err => {
              this.notification.error("Errores al registrar un nuevo usuario");
              return of(new fromActions.SignUpEmailError(err.message));
            })
          )
        )
      )
    );

    this.signInEmail$ = createEffect(() =>
      this.actions$.pipe(
        ofType(fromActions.Types.SIGIN_IN_EMAIL),
        map((action: fromActions.SignInEmail) => action.credentials),
        switchMap(userData =>
          this.httpClient.post<UserResponse>(`${environment.url}api/User/login`, userData).pipe(
            tap((response: UserResponse) => {
              localStorage.setItem('token', JSON.stringify(response.token));
              this.router.navigate(['/']);
            }),
            map((response: UserResponse) =>
              new fromActions.SignInEmailSuccess(response.email, response || null)
            ),
            catchError(err => {
              this.notification.error("Las credenciales no son correctas");
              return of(new fromActions.SignInEmailError(err.message));
            })
          )
        )
      )
    );

    this.Init$ = createEffect(() =>
      this.actions$.pipe(
        ofType(fromActions.Types.INIT),
        switchMap(() => {
          const token = localStorage.getItem('token');

          if (token) {
            return this.httpClient.get<UserResponse>(`${environment.url}api/User`).pipe(
              map(res => new fromActions.InitAuthorized(res.email, res)),
              catchError(err => of(new fromActions.InitError(err.message)))
            );
          }

          return of(new fromActions.InitUnauthorized());
        })
      )
    );
  }
}