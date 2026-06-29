import { Component, signal, ChangeDetectionStrategy, inject } from '@angular/core';
import { form, required, email, minLength, FormField } from '@angular/forms/signals';
import { CommonModule } from '@angular/common';
import { UiButtonComponent } from 'ui-components';
import { ReactiveFormsModule } from '@angular/forms';
import { AuthService } from '../../services/auth.service';
import { Store } from '@ngrx/store';
import { authActions } from '../../store/actions/auth.actions';
import { selectIsLoading, selectLoginError } from '../../store/selectors/login.selector';

@Component({
  selector: 'app-login.component',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, UiButtonComponent, FormField],
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class LoginComponent {
  private authService = inject(AuthService);
  private store = inject(Store);

  isLoading = this.store.selectSignal(selectIsLoading);
  loginError = this.store.selectSignal(selectLoginError);

  loginModel = signal<UserCredentials>({
    email: '',
    password: '',
  });

  loginForm = form(this.loginModel, (fieldPath) => {
    required(fieldPath.email, { message: 'Email is required' });
    email(fieldPath.email, { message: 'Enter a valid email address' });
    required(fieldPath.password, { message: 'Password is required' });
    minLength(fieldPath.password, 8, { message: 'Password must be at least 8 characters' });
  });

  onSubmit(event: Event) {
    event.preventDefault();
    this.authService.login(this.loginModel());
    this.store.dispatch(
      authActions.login({
        credentials: {
          email: this.loginForm.email().value(),
          password: this.loginForm.password().value(),
        },
      }),
    );
  }
}
