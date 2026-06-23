import { Component, OnInit } from '@angular/core';
import { CartService } from '../cart.service';
import { Product } from 'src/app/models/product';

@Component({
  selector: 'app-cart-list',
  templateUrl: './cart-list.component.html',
  styleUrls: ['./cart-list.component.css'],
})
export class CartListComponent implements OnInit {
  cartItems: Product[] = [];
  totalPrice: number = 0;
  message = '';

  constructor(private cartService: CartService) {}

  ngOnInit(): void {
    this.loadCart();
  }

  loadCart(): void {
    this.cartService.getCartItems().subscribe((data) => {
      this.cartItems = data;
      this.totalPrice = this.getTotalPrice();
    });
  }

  getTotalPrice(): number {
    let total = 0;
    for (let item of this.cartItems) {
      total += item.price * (item.quantity || 1);
    }
    return total;
  }

  getTotalItems(): number {
    return this.cartItems.reduce((sum, item) => sum + (item.quantity || 1), 0);
  }

  updateQuantity(item: Product, quantity: number): void {
    if (!item._id || quantity < 1) return;

    this.cartService.updateQuantity(item._id, quantity).subscribe((updatedItem) => {
      this.cartItems = this.cartItems.map((cartItem) =>
        cartItem._id === updatedItem._id ? updatedItem : cartItem
      );
      this.totalPrice = this.getTotalPrice();
    });
  }

  clearCart(): void {
    this.cartService.clearCart().subscribe(() => {
      this.cartItems = [];
      this.totalPrice = 0;
      this.message = 'Cart cleared';
    });
  }

  checkOut(): void {
    this.cartService.checkout(this.cartItems).subscribe((result) => {
      this.cartItems = [];
      this.totalPrice = 0;
      this.message = `${result.message}. ${result.itemCount} item(s), PHP ${result.total.toFixed(2)}`;
    });
  }

  deleteItem(item: Product): void {
    if (!item._id) return;

    this.cartService.deleteItem(item._id).subscribe(() => {
      this.cartItems = this.cartItems.filter((i) => i._id !== item._id);
      this.totalPrice = this.getTotalPrice();
    });
  }
}
