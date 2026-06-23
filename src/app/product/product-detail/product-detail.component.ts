import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { CartService } from 'src/app/cart/cart.service';
import { Product } from 'src/app/models/product';
import { ProductService } from '../product.service';

@Component({
  selector: 'app-product-detail',
  templateUrl: './product-detail.component.html',
  styleUrls: ['./product-detail.component.css']
})
export class ProductDetailComponent implements OnInit {
  product?: Product;
  quantity = 1;
  message = '';

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private productService: ProductService,
    private cartService: CartService
  ) {}

  ngOnInit(): void {
    const productId = this.route.snapshot.paramMap.get('id');

    if (!productId) {
      return;
    }

    this.productService.getProduct(productId).subscribe((product) => {
      this.product = product;
    });
  }

  decreaseQuantity(): void {
    if (this.quantity > 1) {
      this.quantity -= 1;
    }
  }

  increaseQuantity(): void {
    const maxStock = this.product?.stock || 99;

    if (this.quantity < maxStock) {
      this.quantity += 1;
    }
  }

  addToCart(): void {
    if (!this.product) return;

    this.cartService.addToCart(this.product, this.quantity).subscribe((item) => {
      this.message = `${item.name} added to cart`;
    });
  }

  buyNow(): void {
    if (!this.product) return;

    this.cartService.addToCart(this.product, this.quantity).subscribe(() => {
      this.router.navigate(['/cart']);
    });
  }
}
