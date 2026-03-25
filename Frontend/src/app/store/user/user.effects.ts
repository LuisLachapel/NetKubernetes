import { Injectable } from "@angular/core";
import { Router } from "@angular/router";
import { NotificationService } from "@app/services";
import { Actions, createEffect, ofType } from '@ngrx/effects';
import * as fromActions from './user.actions';
import { HttpClient } from "@angular/common/http";
import {  of  } from "rxjs";
import { catchError, map, switchMap,  tap } from "rxjs/operators";
import { UserResponse } from "./user.models";
import { environment } from "@src/environments/environment";

@Injectable()
export class UserEffects {

    constructor(
        private httpClient: HttpClient,
        private actions$: Actions,
        private notification: NotificationService,
        private router: Router
    ) { }

    signUpEmail$ = createEffect(() =>
        this.actions$.pipe(
            ofType(fromActions.Types.SIGN_UP_EMAIL),
            map((action: fromActions.SignUpEmail) => action.user),
            switchMap(userData =>
                this.httpClient.post<UserResponse>(`${environment.url}/api/User/register`, userData).pipe(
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

    signIpEmail$ = createEffect(() =>
        this.actions$.pipe(
            ofType(fromActions.Types.SIGIN_IN_EMAIL),
            map((action: fromActions.SignInEmail) => action.credentials),
            switchMap(userData =>
                this.httpClient.post<UserResponse>(`${environment.url}/api/User/login`, userData).pipe(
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

    Init$ = createEffect(() =>
        this.actions$.pipe(
            ofType(fromActions.Types.INIT),
            switchMap(async () => localStorage.getItem('token')),
            switchMap(token => {
                if(token){
                  return  this.httpClient.get<UserResponse>(`${environment.url}/api/User`)
                .pipe(
                    tap((response: UserResponse) => {
                       console.log('data del usuario en sesion', response);
                    }),
                    map((response: UserResponse) =>
                        new fromActions.InitAuthorized(response.email, response || null)
                    ),
                    catchError(err => {
                        
                        return of(new fromActions.InitError(err.message));
                    })
                )
                }else {
                    return of (new fromActions.InitUnauthorized());
                }
                

            }

            )
        )
    );
}