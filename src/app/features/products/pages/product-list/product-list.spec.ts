import { TestBed } from '@angular/core/testing';
import { of, throwError } from 'rxjs';
import { ApiService } from '../../../../core/services/api.service';
import { Product } from '../../models/product.model';
import { ProductService } from '../../services/product.service';
import { describe, it, expect, beforeEach, vi } from 'vitest';
describe('ProductService', () => {
  let service: ProductService;

  const mockProducts: Product[] = [
    {
      id: 1,
      title: 'Laptop',
      price: 10,
      image: '',
      category: 'tech',
      rating: { rate: 4, count: 12 },
    },
    {
      id: 2,
      title: 'Bread',
      price: 20,
      image: '',
      category: 'food',
      rating: { rate: 5, count: 8 },
    },
  ];

  const apiMock = {
    get: vi.fn(() => of(mockProducts)),
  };

  beforeEach(() => {
    apiMock.get.mockReturnValue(of(mockProducts));

    TestBed.configureTestingModule({
      providers: [ProductService, { provide: ApiService, useValue: apiMock }],
    });

    service = TestBed.inject(ProductService);
  });

  it('loads products', () => {
    service.getProducts();

    expect(service.products().length).toBe(2);
    expect(service.loading()).toBe(false);
  });

  it('gets categories', () => {
    service.getProducts();

    expect(service.categories()).toEqual(['tech', 'food']);
  });

  it('filters by category', () => {
    service.getProducts();

    expect(service.byCategory('tech')).toEqual([mockProducts[0]]);
  });

  it('sets an error when loading fails', () => {
    apiMock.get.mockReturnValue(throwError(() => new Error('API error')));

    service.getProducts();

    expect(service.error()).toBe('Erreur lors du chargement des produits');
    expect(service.loading()).toBe(false);
  });
});
