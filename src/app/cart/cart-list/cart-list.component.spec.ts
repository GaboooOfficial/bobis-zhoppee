import { ComponentFixture, TestBed } from '@angular/core/testing';
import { NO_ERRORS_SCHEMA } from '@angular/core';
import { of } from 'rxjs';

import { CartListComponent } from './cart-list.component';
import { CartService } from '../cart.service';

describe('CartListComponent', () => {
  let component: CartListComponent;
  let fixture: ComponentFixture<CartListComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [CartListComponent],
      providers: [
        {
          provide: CartService,
          useValue: {
            getCartItems: () => of([]),
            clearCart: () => of(undefined),
            checkout: () => of({ message: 'Checkout successful' }),
            updateQuantity: () => of({ _id: '1', name: 'Sample', price: 1, imageUrl: 'Product_01.jpg' }),
            deleteItem: () => of(undefined),
          },
        },
      ],
      schemas: [NO_ERRORS_SCHEMA],
    });
    fixture = TestBed.createComponent(CartListComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
