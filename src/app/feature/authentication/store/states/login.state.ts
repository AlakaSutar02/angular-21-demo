import { pipe, switchMap, tap, catchError, of } from 'rxjs';

export interface LoginState {
  isLoading: boolean;
  error: string | null;
  token: string | null;
}

const initialState: LoginState = {
  isLoading: false,
  error: null,
  token: null,
};
