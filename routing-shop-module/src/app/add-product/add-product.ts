import { Component, inject } from '@angular/core';
import { Router } from '@angular/router';
import { ProductService } from '../services/product.service';
import { Product } from '../models/product.model';

@Component({
  selector: 'app-add-product',
  standalone: false,
  templateUrl: './add-product.html',
  styleUrl: './add-product.css',
})
export class AddProduct {

  private productService = inject(ProductService);
  private router = inject(Router);

  name: string = '';
  description: string = '';
  price: number = 0;
  category: string = '';
  image: string = '';
  isAvailable: boolean = true;
  discount: number = 0;

  addProduct() {

    const newProduct: Product = {
      id: Date.now(),
      name: this.name,
      description: this.description,
      price: this.price,
      category: this.category,
      image: this.image,
      isAvailable: this.isAvailable,
      discount: this.discount
    };

    this.productService.addProduct(newProduct);

    this.router.navigate(['/products']);
  }
}