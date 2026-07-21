import { CommonModule } from '@angular/common';
import { Component, computed, inject, signal } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { AuthService, passwordValidator } from '@core/services/auth.service';
import { ThemeSwitcher } from '../../../../shared/components/theme-switcher/theme-switcher';
@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, RouterLink,ThemeSwitcher],
  templateUrl: './login.html',
  styleUrl: './login.scss',
})
export class LoginPage {
  private readonly auth = inject(AuthService);
  private readonly router = inject(Router);
  private readonly fb = inject(FormBuilder);

  readonly user = this.auth.user;
  readonly isAuthenticated = this.auth.isAuthenticated;
  readonly displayName = computed(() => this.user()?.name ?? '');
  readonly error = signal<string | null>(null);

  form: FormGroup;

  constructor() {
    this.form = this.fb.group({
      email: ['', [Validators.required, Validators.email]],
      password: ['', [Validators.required, Validators.minLength(4), passwordValidator()]],
      rememberMe: [false]
    });
  }

  login(): void {
  this.error.set(null);

  if (this.form.invalid) {
    return;
  }

  const {
    email,
    password,
    rememberMe
  } = this.form.value;


  const loggedIn = this.auth.login(
    email,
    password,
    rememberMe
  );


  if (!loggedIn) {
    this.error.set('Invalid email or password.');
    return;
  }


  void this.router.navigateByUrl('/products', {
    state: { welcome: true },
  });
  console.log(this.form.value);
}
  logout(): void {
    this.auth.logout();
    this.form.reset();
  }
}
