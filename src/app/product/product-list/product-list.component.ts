import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { ProductService } from '../product.service';
import { Product } from 'src/app/models/product';
import { CartService } from 'src/app/cart/cart.service';

@Component({
  selector: 'app-product-list',
  templateUrl: './product-list.component.html',
  styleUrls: ['./product-list.component.css']
})
export class ProductListComponent implements OnInit {
  products: Product[] = [];
  categories = ['All', 'Fashion', 'Gadgets', 'Home', 'Shoes', 'Bags', 'Accessories', 'Sports'];
  selectedCategory = 'All';
  searchTerm = '';
  message = '';
  isLoading = false;

  constructor(
    private route: ActivatedRoute,
    private productService: ProductService,
    private cartService: CartService
  ) {}

  ngOnInit(): void {
    this.route.queryParams.subscribe((params) => {
      this.searchTerm = params['search'] || '';
      this.selectedCategory = params['category'] || 'All';
      this.loadProducts();
    });
  }

  loadProducts(): void {
    this.isLoading = true;
    this.productService.getProducts(this.searchTerm, this.selectedCategory).subscribe((data) => {
      this.products = data;
      this.isLoading = false;
    });
  }

  selectCategory(category: string): void {
    this.selectedCategory = category;
    this.loadProducts();
  }

  addToCart(product: Product, event: MouseEvent): void {
    event.preventDefault();
    event.stopPropagation();

    this.cartService.addToCart(product).subscribe((cartItem) => {
      this.message = `${cartItem.name} added to cart`;
    });
  }
}
