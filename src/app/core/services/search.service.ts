import { Injectable, signal } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class SearchService {
  private readonly searchTermState = signal('');

  readonly searchTerm = this.searchTermState.asReadonly();

  setSearch(value: string): void {
    this.searchTermState.set(value.trim());
  }

  clearSearch(): void {
    this.searchTermState.set('');
  }
}
