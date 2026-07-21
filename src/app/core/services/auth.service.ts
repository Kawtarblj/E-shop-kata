import { Injectable, computed, signal } from '@angular/core';
import { AbstractControl, ValidationErrors, ValidatorFn } from '@angular/forms';

export interface AuthUser {
  email: string;
  name: string;
  password?: string;
   phone: string;
  address: string;
  avatar: string;
  createdAt: Date;
  role: string;
  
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
private readonly rememberKey = 'remember_me';
  private readonly usersStorageKey = 'auth_users';
  private readonly defaultUsers = [
    { email: 'admin@example.com', password: 'Admin123', name: 'Admin' }
  ];
  private readonly userState = signal<AuthUser | null>(this.loadUser());

  readonly user = this.userState.asReadonly();
  readonly isAuthenticated = computed(() => this.userState() !== null);

  constructor() {
    this.initializeUsers();
  }

  private initializeUsers(): void {
    if (typeof window === 'undefined') return;
    
    const existingUsers = sessionStorage.getItem(this.usersStorageKey);
    if (!existingUsers) {
      sessionStorage.setItem(this.usersStorageKey, JSON.stringify(this.defaultUsers));
    }
  }

  login(email: string, password: string , rememberMe: boolean): boolean {
    const normalizedEmail = email.trim().toLowerCase();
    const normalizedPassword = password.trim();

    if (!normalizedEmail || !this.validatePassword(normalizedPassword)) {
      return false;
    }

    const users = this.getUsers();
    const user = users.find(u => u.email === normalizedEmail && u.password === normalizedPassword);

    if (!user) {
      return false;
    }

    const authUser: AuthUser = {
      email: normalizedEmail,
      name: user.name,
      phone: '',
      address: '',
      avatar: 'assets/avatar.png',
      createdAt: new Date(),
      role: 'USER'
    

    };
this.userState.set(authUser);

this.saveUser(authUser, rememberMe);

return true;
  }

  register(email: string, password: string, name: string): { success: boolean; message: string } {
    const normalizedEmail = email.trim().toLowerCase();
    const normalizedPassword = password.trim();
    const normalizedName = name.trim();

    if (!normalizedEmail || !normalizedPassword || !normalizedName) {
      return { success: false, message: 'All fields are required' };
    }

    if (!this.validatePassword(normalizedPassword)) {
      return { success: false, message: 'Password must start with uppercase and contain at least one digit' };
    }

    if (this.isEmailExists(normalizedEmail)) {
      return { success: false, message: 'Email already registered' };
    }

    const newUser = { email: normalizedEmail, password: normalizedPassword, name: normalizedName };
    const users = this.getUsers();
    users.push(newUser);
    this.saveUsers(users);

    return { success: true, message: 'Registration successful. You can now login.' };
  }

  private isEmailExists(email: string): boolean {
    const users = this.getUsers();
    return users.some(u => u.email === email);
  }

  private getUsers(): Array<{ email: string; password: string; name: string }> {
    if (typeof window === 'undefined') return [];

    try {
      const data = sessionStorage.getItem(this.usersStorageKey);
      return data ? JSON.parse(data) : [];
    } catch {
      return [];
    }
  }

  private saveUsers(users: Array<{ email: string; password: string; name: string }>): void {
    if (typeof window !== 'undefined') {
      sessionStorage.setItem(this.usersStorageKey, JSON.stringify(users));
    }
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

    if (typeof window === 'undefined') {
      return null;
    }


    const rememberMe =
      localStorage.getItem(this.rememberKey) === 'true';


    const storage =
      rememberMe ? localStorage : sessionStorage;


    const data = storage.getItem(this.storageKey);


    console.log('Remember me:', rememberMe);
    console.log('Stored user:', data);


    return data ? JSON.parse(data) : null;


  } catch {

    return null;
  }
}

private saveUser(
  user: AuthUser,
  rememberMe: boolean
): void {

  if (typeof window === 'undefined') {
    return;
  }


  const storage = rememberMe 
    ? localStorage 
    : sessionStorage;


  storage.setItem(
    this.storageKey,
    JSON.stringify(user)
  );


  localStorage.setItem(
    this.rememberKey,
    JSON.stringify(rememberMe)
  );
}

 private clearUser(): void {

  if(typeof window !== 'undefined') {

    sessionStorage.removeItem(this.storageKey);
    localStorage.removeItem(this.storageKey);
    localStorage.removeItem(this.rememberKey);

  }
}
private userSignal = signal<AuthUser | null>(null);


updateAvatar(avatar: string) {

  const currentUser = this.user();

  if(currentUser) {

    this.userSignal.set({
      ...currentUser,
      avatar
    });

  }

}
}
