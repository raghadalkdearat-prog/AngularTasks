import { Injectable } from '@angular/core';
import { Product } from '../models/product.model';
import { Observable, of } from 'rxjs';


@Injectable({
  providedIn: 'root'
})
export class ProductService {
  private products: Product[] = [
  {
    id: 1,
    name: 'Laptop',
    description: 'High performance laptop',
    price: 850,
    category: 'Electronics',
    image: 'https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=500',
    isAvailable: true,
    discount: 15
  },
  {
    id: 2,
    name: 'Smartphone',
    description: 'Modern smartphone',
    price: 450,
    category: 'Electronics',
    image: 'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=500',
    isAvailable: true,
    discount: 0
  },
  {
    id: 3,
    name: 'Headphones',
    description: 'Wireless headphones',
    price: 120,
    category: 'Accessories',
    image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500',
    isAvailable: false,
    discount: 10
  },
  {
    id: 4,
    name: 'Smart Watch',
    description: 'Smart fitness watch',
    price: 180,
    category: 'Accessories',
    image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=500',
    isAvailable: true,
    discount: 20
  },
  {
    id: 5,
    name: 'Keyboard',
    description: 'Mechanical keyboard',
    price: 65,
    category: 'Accessories',
    image: 'https://images.unsplash.com/photo-1587829741301-dc798b83add3?w=500',
    isAvailable: true,
    discount: 0
  },
  {
    id: 6,
    name: 'Tablet',
    description: 'Portable tablet',
    price: 300,
    category: 'Electronics',
    image: 'https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?w=500',
    isAvailable: false,
    discount: 5
  },
  {
    id: 7,
    name: 'Gaming Mouse',
    description: 'High precision mouse',
    price: 45,
    category: 'Accessories',
    image: 'https://images.unsplash.com/photo-1527814050087-3793815479db?w=500',
    isAvailable: true,
    discount: 0
  },
  {
    id: 8,
    name: 'Monitor',
    description: 'Full HD monitor',
    price: 220,
    category: 'Electronics',
    image: 'https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?w=500',
    isAvailable: false,
    discount: 0
  }
];


getProducts(): Product[] {
  return this.products;
}
getProductsObservable(): Observable<Product[]> {
  return of(this.products);
}

getProductById(id: number){
    return this.products.find(product => product.id === id);
}

addProduct(product: Product): void {
  this.products.push(product);
}

updateProduct(id: number, updatedProduct: Product): void {
  const index = this.products.findIndex(product => product.id === id);
  if (index !== -1) {
    this.products[index] = updatedProduct;
  }
}

deleteProduct(id: number): void {
  this.products = this.products.filter(product => product.id !== id);

}
getProductCount(): Observable<{ total: number; available: number }> {

  return of({
    total: this.products.length,
    available: this.products.filter(product => product.isAvailable).length
  });

}
}