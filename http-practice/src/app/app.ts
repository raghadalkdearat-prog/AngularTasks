import { Component, signal, inject, OnInit } from '@angular/core';
import { ProductService } from './services/product.service';
import { Product } from './models/product.model';

@Component({
  selector: 'app-root',
  standalone: false,
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App implements OnInit {

  private productService = inject(ProductService);

  product = signal<Product | null>(null);

  productData: Product = {
    id: 2,
    title: '',
    description: '',
    category: '',
    price: 0,
    images: []
  };

  // GET
  ngOnInit(): void {
    this.productService.getproduct(2).subscribe(response => {
      this.product.set(response);
      this.productData = { ...response };
    });
  }

  // PUT
  updateProduct(): void {
    this.productService.updateProduct(1, this.productData)
      .subscribe(response => {
        this.product.set(response);
      });
  }

  // PATCH
  changePrice(): void {
    this.productService.patchProduct(1, {
      price: this.productData.price
    }).subscribe(response => {
      this.product.update(current =>
        current ? { ...current, price: response.price } : current
      );
    });
  }

  // DELETE
  deleteProduct(): void {
    this.productService.deleteProduct(1)
      .subscribe(response => {
        console.log(response);
        this.product.set(null);
      });
  }

}