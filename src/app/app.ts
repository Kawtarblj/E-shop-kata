import { CommonModule } from '@angular/common';
import { Component, computed, inject, OnInit, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { NavigationEnd, Router, RouterLink, RouterOutlet } from '@angular/router';
import { filter } from 'rxjs';
import { AuthService } from './core/services/auth.service';
import { SearchService } from './core/services/search.service';
import { CartService } from './features/cart/services/cart.service';
import { LanguageService } from './core/services/language.service';
import { LanguageSwitcher } from './shared/components/language-switcher/language-switcher';
import { TranslatePipe } from '@ngx-translate/core';
import { ThemeSwitcher } from './shared/components/theme-switcher/theme-switcher';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, RouterLink, FormsModule, CommonModule,LanguageSwitcher,TranslatePipe ,ThemeSwitcher ],
  templateUrl: './app.html',
  styleUrl: './app.scss',
})
export class App implements OnInit {
   protected readonly currentYear = new Date().getFullYear();
    private languageService = inject(LanguageService);

  ngOnInit() {
    this.languageService.init();
  }
  protected readonly title = signal('Gallery_kata');
  protected readonly cartCount = inject(CartService).count;
  protected readonly isAuthenticated = inject(AuthService).isAuthenticated;
  protected readonly user = inject(AuthService).user;
  protected searchTerm = '';

  protected readonly isAuthPage = signal(false);

  private readonly authService = inject(AuthService);
  private readonly searchService = inject(SearchService);
  private readonly router = inject(Router);

  constructor() {
    this.isAuthPage.set(this.router.url.startsWith('/auth'));

    this.router.events
      .pipe(filter((event): event is NavigationEnd => event instanceof NavigationEnd))
      .subscribe((event) => {
        this.isAuthPage.set(event.urlAfterRedirects.startsWith('/auth'));
      });
  }

 protected onSearch(): void {
  this.searchService.setSearch(this.searchTerm);
  this.router.navigate(['/products']);
}

  protected logout(): void {
    this.authService.logout();
  }
  showMenu = signal(false);
  toggleMenu() {
  this.showMenu.update(value => !value);
}
}
