import { createReducer, on } from '@ngrx/store';
import { authActions } from '../actions/auth.actions';

export interface LoginState {
  isLoading: boolean;
  token: string | null;
  error: string | null;
}

export const initialLoginState: LoginState = {
  isLoading: false,
  token: null,
  error: null,
};

export const loginReducer = createReducer(
  initialLoginState,
  on(authActions.login, (state) => ({
    ...state,
    isLoading: true,
    error: null,
  })),
  on(authActions.loginSuccess, (state, { token }) => ({
    ...state,
    isLoading: false,
    token,
  })),
  on(authActions.loginFailure, (state, { error }) => ({
    ...state,
    isLoading: false,
    error,
  })),
);
