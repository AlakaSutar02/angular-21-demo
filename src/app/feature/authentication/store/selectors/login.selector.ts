import { createFeatureSelector, createSelector } from '@ngrx/store';
import { LoginState } from '../reducers/login.reducer';

export const selectLoginState = createFeatureSelector<LoginState>('login');

export const selectIsLoading = createSelector(selectLoginState, (state) => state.isLoading);

export const selectLoginError = createSelector(selectLoginState, (state) => state.error);

export const selectToken = createSelector(selectLoginState, (state) => state.token);
