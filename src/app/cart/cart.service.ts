import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { BehaviorSubject, Observable, tap } from 'rxjs';
import { Product } from '../models/product';
import { environment } from 'src/environments/environment';

@Injectable({
  providedIn: 'root',
})
export class CartService {
  private apiCartUrl = environment.apiUrl + '/cart';
  private cartItemsSubject = new BehaviorSubject<Product[]>([]);

  cartItems$ = this.cartItemsSubject.asObservable();

  constructor(private http: HttpClient) {}

  refreshCart(): void {
    this.http.get<Product[]>(this.apiCartUrl).subscribe((items) => {
      this.cartItemsSubject.next(items);
    });
  }

  getCartItems(): Observable<Product[]> {
    return this.http.get<Product[]>(this.apiCartUrl).pipe(
      tap((items) => this.cartItemsSubject.next(items))
    );
  }

  addToCart(product: Product, quantity = 1): Observable<Product> {
    return this.http.post<Product>(this.apiCartUrl, { ...product, quantity }).pipe(
      tap(() => this.refreshCart())
    );
  }

  updateQuantity(id: string, quantity: number): Observable<Product> {
    return this.http.patch<Product>(`${this.apiCartUrl}/${id}`, { quantity }).pipe(
      tap(() => this.refreshCart())
    );
  }

  deleteItem(id: string): Observable<void> {
    return this.http.delete<void>(`${this.apiCartUrl}/${id}`).pipe(
      tap(() => this.refreshCart())
    );
  }

  clearCart(): Observable<void> {
    return this.http.delete<void>(this.apiCartUrl).pipe(
      tap(() => this.cartItemsSubject.next([]))
    );
  }

  checkout(products: Product[]): Observable<any> {
    return this.http.post<any>(`${this.apiCartUrl}/checkout`, products).pipe(
      tap(() => this.cartItemsSubject.next([]))
    );
  }
}
