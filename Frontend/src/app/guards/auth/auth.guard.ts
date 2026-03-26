import {ActivatedRouteSnapshot, CanActivate, CanActivateChild, CanLoad, GuardResult, MaybeAsync, Route, Router, RouterStateSnapshot, UrlSegment, UrlTree} from '@angular/router';
import {select, Store} from '@ngrx/store';
import * as fromRoot from '@app/store';
import * as fromUser from '@app/store/user';
import {filter, map, Observable, tap} from 'rxjs';
import { Injectable } from '@angular/core';


@Injectable({
    providedIn: 'root'
})
export class AuthGuard implements CanActivate, CanActivateChild, CanLoad {
    constructor(private router: Router, private store: Store<fromRoot.State>){}
    
    canLoad(route: Route, segments: UrlSegment[]): MaybeAsync<GuardResult> {
        return this.check();
    }
   
   
    canActivateChild(childRoute: ActivatedRouteSnapshot, state: RouterStateSnapshot): MaybeAsync<GuardResult> {
         return this.check();
    }
    
    canActivate(route: ActivatedRouteSnapshot, state: RouterStateSnapshot): MaybeAsync<GuardResult> {
        return this.check();
    }


    private check(): Observable<boolean | UrlTree> {
  return this.store.pipe(
    select(fromUser.getUserState),
    filter(state => !state.loading),
    map(state => {
      if (!state.id) {
        return this.router.createUrlTree(['/auth/login']);
      }
      return true;
    })
  );
}
}
