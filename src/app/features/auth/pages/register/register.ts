import { CommonModule } from '@angular/common';
import { Component, computed, inject, signal } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { AuthService, passwordValidator } from '@core/services/auth.service';

@Component({
  selector: 'app-register',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, RouterLink],
  templateUrl: './register.html',
  styleUrl: './register.scss',
})
export class RegisterPage {
  private readonly auth = inject(AuthService);
  private readonly router = inject(Router);
  private readonly fb = inject(FormBuilder);

  readonly error = signal<string | null>(null);
  readonly success = signal<string | null>(null);

  form: FormGroup;

  constructor() {
    this.form = this.fb.group({
      name: ['', [Validators.required, Validators.minLength(2)]],
      email: ['', [Validators.required, Validators.email]],
      password: ['', [Validators.required, Validators.minLength(4), passwordValidator()]],
      confirmPassword: ['', [Validators.required]],
    }, { validators: this.passwordMatchValidator() });
  }

  register(): void {
    this.error.set(null);
    this.success.set(null);

    if (this.form.invalid) {
      return;
    }

    const result = this.auth.register(
      this.form.get('email')?.value,
      this.form.get('password')?.value,
      this.form.get('name')?.value
    );

    if (!result.success) {
      this.error.set(result.message);
      return;
    }

    this.success.set(result.message);
    setTimeout(() => {
      void this.router.navigateByUrl('/auth');
    }, 2000);
  }

  private passwordMatchValidator() {
    return (group: FormGroup) => {
      const password = group.get('password');
      const confirmPassword = group.get('confirmPassword');

      if (password && confirmPassword && password.value !== confirmPassword.value) {
        confirmPassword.setErrors({ passwordMismatch: true });
        return { passwordMismatch: true };
      }

      if (confirmPassword?.hasError('passwordMismatch')) {
        confirmPassword.setErrors(null);
      }

      return null;
    };
  }
}
