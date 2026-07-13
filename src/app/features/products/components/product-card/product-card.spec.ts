import { ComponentFixture, TestBed } from '@angular/core/testing';
import { Product } from '../../models/product.model';
import { ProductCard } from './product-card';
import { describe, it, expect, beforeEach, vi } from 'vitest';
import { provideTranslateService } from '@ngx-translate/core';
describe('ProductCard', () => {
  let component: ProductCard;
  let fixture: ComponentFixture<ProductCard>;

  const product: Product = {
    id: 1,
    title: 'Test product',
    price: 10,
    description: 'Description',
    category: 'test',
    image: '',
    rating: { rate: 4, count: 12 },
  };

  beforeEach(async () => {
  await TestBed.configureTestingModule({
  imports: [ProductCard],
  providers: [
    provideTranslateService()
  ]
}).compileComponents();

    fixture = TestBed.createComponent(ProductCard);
    component = fixture.componentInstance;
    fixture.componentRef.setInput('product', product);
    fixture.detectChanges();
  });

  it('creates', () => {
    expect(component).toBeTruthy();
  });

  it('emits the product when added to cart', () => {
    const emitSpy = vi.spyOn(component.add, 'emit');

    component.addToCart();

    expect(emitSpy).toHaveBeenCalledWith(product);
  });
});
