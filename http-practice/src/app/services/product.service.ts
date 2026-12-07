import { inject, Injectable, Service } from '@angular/core';
import { Product } from '../models/product.model';
import { HttpClient } from '@angular/common/http';



@Injectable({
  providedIn: 'root'
})


export class ProductService {

    private apiUrl = 'https://dummyjson.com/products';
      private http = inject(HttpClient);


      getproduct(id: number) {
        return this.http.get<Product>(`${this.apiUrl}/${id}`);

      }
updateProduct(id: number, updatedProduct: Product) {
        return this.http.put<Product>(`${this.apiUrl}/${id}`, updatedProduct);
      }


       patchProduct(id: number, updatedFields: Partial<Product>) {
        return this.http.patch<Product>(`${this.apiUrl}/${id}`, updatedFields);
      }


        deleteProduct(id: number) {
            return this.http.delete(`${this.apiUrl}/${id}`);
        }
}
