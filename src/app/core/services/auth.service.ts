import { Injectable, computed, signal } from '@angular/core';
import { AbstractControl, ValidationErrors, ValidatorFn } from '@angular/forms';

export interface AuthUser {
  email: string;
  name: string;
}

export function passwordValidator(): ValidatorFn {
  return (control: AbstractControl): ValidationErrors | null => {
    if (!control.value) {
      return null;
    }

    const password = control.value as string;
    const errors: ValidationErrors = {};

   
    if (!/^[A-Z]/.test(password)) {
      errors['noUppercaseStart'] = true;
    }

   
    if (!/\d/.test(password)) {
      errors['noDigit'] = true;
    }

    return Object.keys(errors).length > 0 ? errors : null;
  };
}

@Injectable({
  providedIn: 'root',
})
export class AuthService {
  private readonly storageKey = 'auth_user';
  private readonly expectedEmail = 'admin@example.com';
  private readonly expectedPassword = 'Admin123';
  private readonly userState = signal<AuthUser | null>(this.loadUser());

  readonly user = this.userState.asReadonly();
  readonly isAuthenticated = computed(() => this.userState() !== null);

  login(email: string, password: string): boolean {
    const normalizedEmail = email.trim().toLowerCase();
    const normalizedPassword = password.trim();

    if (!normalizedEmail || !this.validatePassword(normalizedPassword)) {
      return false;
    }

    if (normalizedEmail !== this.expectedEmail || normalizedPassword !== this.expectedPassword) {
      return false;
    }

    const user: AuthUser = {
      email: normalizedEmail,
      name: normalizedEmail.split('@')[0] || 'User',
    };

    this.userState.set(user);
    this.saveUser(user);
    return true;
  }

  private validatePassword(password: string): boolean {
   
    if (password.length < 4) {
      return false;
    }

    if (!/^[A-Z]/.test(password)) {
      return false;
    }

    if (!/\d/.test(password)) {
      return false;
    }

    return true;
  }

  logout(): void {
    this.userState.set(null);
    this.clearUser();
  }

  private loadUser(): AuthUser | null {
    try {
      if (typeof window === 'undefined') return null;

      const data = sessionStorage.getItem(this.storageKey);
      return data ? JSON.parse(data) : null;
    } catch {
      return null;
    }
  }

  private saveUser(user: AuthUser): void {
    if (typeof window !== 'undefined') {
      sessionStorage.setItem(this.storageKey, JSON.stringify(user));
    }
  }

  private clearUser(): void {
    if (typeof window !== 'undefined') {
      sessionStorage.removeItem(this.storageKey);
    }
  }
}
