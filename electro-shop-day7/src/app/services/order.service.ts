import { Injectable, inject, signal } from '@angular/core';
import { HttpClient } from '@angular/common/http';

@Injectable({
  providedIn: 'root'
})
export class OrderService {

  private http = inject(HttpClient);

  private apiUrl = 'https://dummyjson.com/carts/add';

  orderDetails = signal<any>(null);

  placeOrder(order: any) {
    return this.http.post<any>(this.apiUrl, order);
  }

}