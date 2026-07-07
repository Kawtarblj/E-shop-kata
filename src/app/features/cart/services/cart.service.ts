import { Injectable, computed, signal } from '@angular/core';
import { Product } from '../../products/models/product.model';
import { CartItem } from '../models/cart.model';

@Injectable({ providedIn: 'root' })
export class CartService {
  private readonly storageKey = 'cart';
  private readonly itemsState = signal<CartItem[]>(this.loadFromStorage());

  readonly cartItems = this.itemsState.asReadonly();

  readonly total = computed(() =>
    this.itemsState().reduce((sum, item) => sum + item.price * item.quantity, 0),
  );

  readonly count = computed(() => this.itemsState().length);

  readonly quantityTotal = computed(() => 
    this.itemsState().reduce((sum, item) => sum + item.quantity, 0)
  );

  private loadFromStorage(): CartItem[] {
    try {
      if (typeof window === 'undefined') return [];

      const data = localStorage.getItem(this.storageKey);
      return data ? JSON.parse(data) : [];
    } catch (err) {
      console.error('Cart load error:', err);
      return [];
    }
  }

  private saveToStorage(items: CartItem[]): void {
    if (typeof window !== 'undefined') {
      localStorage.setItem(this.storageKey, JSON.stringify(items));
    }
  }

  add(product: Product): void {
    this.itemsState.update((list) => {
      const existing = list.find((item) => item.id === product.id);
      const newList = existing
        ? list.map((item) =>
            item.id === product.id ? { ...item, quantity:Math.min(item.quantity + 1, 100)  } : item,
          )
        : [...list, { ...product, quantity: 1 }];

      this.saveToStorage(newList);
      return newList;
    });
  }

  decrease(productId: number): void {
    this.itemsState.update((list) => {
      const newList = list
        .map((item) => (item.id === productId ? { ...item, quantity: Math.max(item.quantity - 1, 1) } : item))
        .filter((item) => item.quantity > 0);

      this.saveToStorage(newList);
      return newList;
    });
  }

  remove(productId: number): void {
    this.itemsState.update((list) => {
      const newList = list.filter((item) => item.id !== productId);
      this.saveToStorage(newList);
      return newList;
    });
  }

  clear(): void {
    this.itemsState.set([]);
    this.saveToStorage([]);
  }
}
