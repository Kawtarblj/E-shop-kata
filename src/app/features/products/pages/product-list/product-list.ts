import { CommonModule } from '@angular/common';
import { Component, inject, signal } from '@angular/core';
import { CartService } from '../../../cart/services/cart.service';
import { ProductCard } from '../../components/product-card/product-card';
import { Product } from '../../models/product.model';
import { ProductService } from '../../services/product.service';

@Component({
  selector: 'app-product-list',
  standalone: true,
  imports: [CommonModule, ProductCard],
  templateUrl: './product-list.html',
  styleUrl: './product-list.scss',
})
export class ProductList {
  private readonly productService = inject(ProductService);
  private readonly cart = inject(CartService);

  readonly searchResults = this.productService.filteredProducts;
  readonly hasSearch = this.productService.hasSearch;
  readonly loading = this.productService.loading;
  readonly error = this.productService.error;
  readonly pageSize = 3;
  readonly categoryIndex = signal<Record<string, number>>({});

  constructor() {
    this.productService.getProducts();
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
