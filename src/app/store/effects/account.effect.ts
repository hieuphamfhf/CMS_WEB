import {Injectable} from '@angular/core';
import {Actions, Effect, ofType} from '@ngrx/effects';
import {Observable, of} from 'rxjs';
import {AuthenticationActionTypes, Login, LoginFailure, LoginSuccess} from 'src/app/store/actions';
import {catchError, concatMap, map, switchMap, tap} from 'rxjs/operators';
import {AccountService} from 'src/app/api/account.service';
import {Router} from '@angular/router';

@Injectable()
export class AccountEffect {
  @Effect()
  Login: Observable<any> = this.actions$
    .pipe(
      ofType(AuthenticationActionTypes.LOGIN),
      map((ac: Login) => ac.payload),
      switchMap((ac: any) => this.accountService.Login(ac)
        .pipe(
          tap(console.log),
          map((user) => {
            if (user.loginPass !== 'Pass') {
              throw new Error('Login Failed.');
            }
            return new LoginSuccess(user.permission);
          }),
          catchError((error) => of(new LoginFailure(error)))
        ))
    );

  @Effect({dispatch: false})
  LoginSuccess: Observable<any> = this.actions$.pipe(
    ofType(AuthenticationActionTypes.LOGIN_SUCCESS),
    tap((payload: { payload: any }) => {
      localStorage.setItem('PERMISSION', JSON.stringify(payload.payload));
    }),
    concatMap(() => this.router.navigate(['/form/search']))
  );

  @Effect({dispatch: false})
  LoginFailure: Observable<any> = this.actions$.pipe(
    ofType(AuthenticationActionTypes.LOGIN_FAILURE)
  );

  @Effect({dispatch: false})
  Logout: Observable<any> = this.actions$.pipe(
    ofType(AuthenticationActionTypes.LOGOUT),
    concatMap(() => this.router.navigate(['/login']))
  );

  constructor(
    private actions$: Actions,
    private accountService: AccountService,
    private router: Router) {
  }
}
