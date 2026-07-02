import { CommonModule } from '@angular/common';
import { Component, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterLink, RouterOutlet } from '@angular/router';
import { SearchService } from './core/services/search.service';
import { CartService } from './features/cart/services/cart.service';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, RouterLink, FormsModule, CommonModule],
  templateUrl: './app.html',
  styleUrl: './app.scss',
})
export class App {
  protected readonly title = signal('Gallery_kata');
  protected readonly cartCount = inject(CartService).count;
  protected searchTerm = '';

  private readonly searchService = inject(SearchService);

  protected onSearch(): void {
    this.searchService.setSearch(this.searchTerm);
  }
}
