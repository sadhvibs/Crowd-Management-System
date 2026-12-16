import { Injectable, Service } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
    providedIn: 'root'
})
export class AuthService {
    private apiUrl = 'https://hiring-dev.internal.kloudspot.com/api/auth/login';
    private readonly TOKEN_KEY = 'access_token';
    constructor(private http: HttpClient) { }

    login(username: string, password: string): Observable<unknown> {

        const payload = {
            email: username,
            password: password
        };

        return this.http.post(this.apiUrl, payload);
    }
    getToken(): string | null {
        return localStorage.getItem(this.TOKEN_KEY);
    }

    isAuthenticated(): boolean {
        return !!this.getToken();
    }

    logout(): void {
        localStorage.removeItem(this.TOKEN_KEY);
    }
}
