import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { delay, firstValueFrom, Observable, of, throwError } from 'rxjs';

@Injectable({ providedIn: 'root' })
export class AuthService {
  private mockUser = {
    email: 'alakasutar02@gmail.com',
    password: 'password123',
  };

  constructor(private http: HttpClient) {}

  login(credentials: UserCredentials): Observable<object> {
    if (
      credentials.email === this.mockUser.email &&
      credentials.password === this.mockUser.password
    ) {
      // A fake mock JWT token payload
      const mockJwt =
        'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOiIxMjM0NTY3ODkwIiwibmFtZSI6IkFsYWthIiwiaWF0IjoxNTE2MjM5MDIyfQ';
      return of({ token: mockJwt }).pipe(delay(1000));
    }

    return throwError(() => new Error('Invalid email or password')).pipe(delay(1000));
  }

  logout(): void {
    localStorage.removeItem('token');
  }

  getToken(): string | null {
    return localStorage.getItem('token');
  }

  isLoggedIn(): boolean {
    return !!this.getToken();
  }
}
