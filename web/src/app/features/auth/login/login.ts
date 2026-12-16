import { Component, inject } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { MATERIAL_MODULES } from '../../../shared/material';
import { AuthService } from '../../../core/services/auth-service';
import { Router } from '@angular/router';
import { HttpErrorResponse } from '@angular/common/http';
import { finalize } from 'rxjs/internal/operators/finalize';
import { TitleCasePipe } from '@angular/common';

@Component({
  imports: [
    ReactiveFormsModule,
    ...MATERIAL_MODULES,
    TitleCasePipe
  ],
  selector: 'app-login',
  standalone: true,
  styleUrl: './login.scss',
  templateUrl: './login.html',
})
export class Login {

  hidePassword = true;
  isLoading = false;
  loginError: string | null = null;
  loginForm = inject(FormBuilder).group({
    username: ['', [Validators.required]],
    password: ['', Validators.required]
  });

  constructor(
    private authService: AuthService,
    private router: Router
  ) { }


  onSubmit(): void {
    this.loginError = null;
    if (this.loginForm.invalid) {
      this.loginForm.markAllAsTouched();
      return;
    }

    const { username, password } = this.loginForm.getRawValue();

    this.isLoading = true;

    this.authService.login(username ?? '', password ?? '')
      .pipe(
        finalize(() => {
          this.isLoading = false;
        })
      )
      .subscribe({
        next: (response: any) => {
          localStorage.setItem('access_token', response.token);
          this.router.navigate(['/dashboard'], {
            replaceUrl: true
          });
        },

        error: (error: HttpErrorResponse) => {
          this.loginError =
            error.error?.errorMessage ||
            'Login failed. Please try again.';
        }
      });
  }
}