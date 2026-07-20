import { Injectable, signal } from '@angular/core';
//decorateur une seul instance dan app
@Injectable({
  providedIn:'root'
})
export class ThemeService {

private readonly theme =signal<'light'|'dark'>('light');


readonly currentTheme =this.theme.asReadonly();



constructor() {
  if (typeof window !== 'undefined') {
    const saved = localStorage.getItem('theme') as 'light' | 'dark' | null;
    this.setTheme(saved ?? 'light');
  }
}


setTheme(theme: 'light' | 'dark') {
  this.theme.set(theme);

  if (typeof document !== 'undefined') {
    document.documentElement.setAttribute('data-theme', theme);
  }

  if (typeof localStorage !== 'undefined') {
    localStorage.setItem('theme', theme);
  }
}
toggleTheme(){
const newTheme =this.theme() === 'light'? 'dark': 'light';
this.setTheme(newTheme);

}
}