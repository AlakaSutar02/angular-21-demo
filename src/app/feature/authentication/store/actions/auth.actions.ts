import { createActionGroup, props, emptyProps } from '@ngrx/store';

export const authActions = createActionGroup({
  source: 'Auth',
  events: {
    Login: props<{ credentials: UserCredentials }>(),
    'Login Success': props<{ token: string }>(),
    'Login Failure': props<{ error: string }>(),
  },
});
