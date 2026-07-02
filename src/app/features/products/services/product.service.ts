import { Injectable, signal, computed, inject } from '@angular/core';
import { ApiService } from '../../../core/services/api.service';
import { Product } from '../models/product.model';
import { SearchService } from '../../../core/services/search.service';

@Injectable({
  providedIn: 'root',
})
export class ProductService {
  private readonly api = inject(ApiService);
  private readonly searchService = inject(SearchService);

  private readonly productsState = signal<Product[]>([]);
  private readonly loadingState = signal(false);
  private readonly errorState = signal<string | null>(null);

  readonly products = this.productsState.asReadonly();
  readonly loading = this.loadingState.asReadonly();
  readonly error = this.errorState.asReadonly();
  readonly searchTerm = this.searchService.searchTerm;

  readonly hasSearch = computed(() => this.searchTerm().length > 0);

  readonly filteredProducts = computed(() => {
    const search = this.searchTerm().toLowerCase();

    if (!search) {
      return [];
    }

    return this.productsState().filter((product) => product.title.toLowerCase().includes(search));
  });

  readonly categories = computed(() => {
    return [
      ...new Set(
        this.productsState()
          .map((product) => product.category)
          .filter((category): category is string => !!category),
      ),
    ];
  });

  getProducts(): void {
    this.loadingState.set(true);
    this.errorState.set(null);

    this.api.get<Product[]>('products').subscribe({
      next: (products) => {
        this.productsState.set(products);
        this.loadingState.set(false);
      },
      error: () => {
        this.errorState.set('Erreur lors du chargement des produits');
        this.loadingState.set(false);
      },
    });
  }

  byCategory(category: string): Product[] {
    return this.productsState().filter((product) => product.category === category);
  }

  clearSearch(): void {
    this.searchService.clearSearch();
  }

  clearProducts(): void {
    this.productsState.set([]);
    this.errorState.set(null);
  }
}
