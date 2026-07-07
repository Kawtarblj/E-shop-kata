import { CommonModule } from '@angular/common';
import { Component, inject,OnInit, signal } from '@angular/core';
import { Router } from '@angular/router';
import { CartService } from '@features/cart/services/cart.service';
import { ProductCard } from '../../components/product-card/product-card';
import { Product } from '../../models/product.model';
import { ProductService } from '../../services/product.service';
import { AuthService } from '@core/services/auth.service';
import { TranslatePipe } from '@ngx-translate/core';
@Component({
  selector: 'app-product-list',
  standalone: true,
  imports: [CommonModule, ProductCard,TranslatePipe],
  templateUrl: './product-list.html',
  styleUrl: './product-list.scss',
})
export class ProductList implements OnInit {



  private readonly productService = inject(ProductService);
  private readonly cart = inject(CartService);
  private readonly router = inject(Router);
  private readonly auth = inject(AuthService);

  
  readonly searchResults = this.productService.filteredProducts;
  readonly hasSearch = this.productService.hasSearch;
  readonly loading = this.productService.loading;
  readonly error = this.productService.error;
  readonly pageSize = 3;
  readonly categoryIndex = signal<Record<string, number>>({});
  readonly showWelcome = signal(false);
  readonly welcomeName = signal('there');

    ngOnInit() {
    this.welcomeName.set(this.auth.user()?.name ?? 'there');
  }
  constructor() {
    this.productService.getProducts();

    const state = this.router.getCurrentNavigation()?.extras.state as { welcome?: boolean } | null;
    if (state?.welcome) {
      this.showWelcome.set(true);
      this.welcomeName.set(this.auth.user()?.name ?? 'there');

      setTimeout(() => {
        this.showWelcome.set(false);
      }, 4800);
    }
  }

  onAddToCart(product: Product): void {
    this.cart.add(product);
  }

  clearSearch(): void {
    this.productService.clearSearch();
  }

  categories(): string[] {
    return this.productService.categories();
  }

  byCategory(category: string): Product[] {
    return this.productService.byCategory(category);
  }

  getVisibleProducts(category: string): Product[] {
    const start = this.categoryIndex()[category] || 0;
    const products = this.byCategory(category);

    return products.slice(start, start + this.pageSize);
  }

  next(category: string): void {
    const products = this.byCategory(category);
    const current = this.categoryIndex()[category] || 0;
    let nextIndex = current + this.pageSize;

    if (nextIndex >= products.length) {
      nextIndex = 0;
    }

    this.categoryIndex.update((state) => ({
      ...state,
      [category]: nextIndex,
    }));
  }
}
