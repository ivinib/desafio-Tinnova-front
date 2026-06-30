import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, tap } from 'rxjs';
import { LoginResponse } from '../models/vehicle.model';

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private apiUrl = 'http://localhost:8080/auth';

  constructor(private http: HttpClient) {}

  login(credentials: any): Observable<LoginResponse> {
    return this.http.post<LoginResponse>(`${this.apiUrl}/login`, credentials).pipe(
      tap(res => {
        localStorage.setItem('jwt_token', res.token);
        this.saveUserRole(res.token);
      })
    );
  }

  private saveUserRole(token: string) {
    try {
      const payloadBase64 = token.split('.')[1];
      const payloadDecoded = JSON.parse(atob(payloadBase64));
      localStorage.setItem('user_role', payloadDecoded.role); 
    } catch (error) {
      console.error("Erro ao decodificar o token JWT", error);
    }
  }

  getToken(): string | null {
    return localStorage.getItem('jwt_token');
  }

  isAdmin(): boolean {
    return localStorage.getItem('user_role') === 'ROLE_ADMIN';
  }

  isLoggedIn(): boolean {
    return !!this.getToken();
  }

  logout() {
    localStorage.clear();
  }
}
