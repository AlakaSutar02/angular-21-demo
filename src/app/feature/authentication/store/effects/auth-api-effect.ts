import { inject, Injectable } from '@angular/core';
import { Actions, createEffect, ofType } from '@ngrx/effects';
import { catchError, map, switchMap, of, tap } from 'rxjs';
import { Router } from '@angular/router';
import { AuthService } from '../../services/auth.service';
import { authActions } from '../actions/auth.actions';

@Injectable()
export class LoginEffects {
  private actions$ = inject(Actions);
  private authService = inject(AuthService);
  private router = inject(Router);

  login$ = createEffect(() =>
    this.actions$.pipe(
      ofType(authActions.login),
      switchMap((action) =>
        this.authService.login(action.credentials).pipe(
          tap((response) => console.log('2. AuthService successfully returned:', response)),
          map((res: any) => {
            return authActions.loginSuccess({ token: res.token });
          }),
          catchError((err) => {
            console.error('X. AuthService threw an error:', err);
            return of(authActions.loginFailure({ error: err.message || 'Login Failed' }));
          }),
        ),
      ),
    ),
  );

  loginSuccess$ = createEffect(
    () =>
      this.actions$.pipe(
        ofType(authActions.loginSuccess),
        tap(() => this.router.navigate(['/dashboard'])),
      ),
    { dispatch: false },
  );
}
