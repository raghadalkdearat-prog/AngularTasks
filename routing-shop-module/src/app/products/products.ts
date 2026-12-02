import { Component, inject, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { ProductService } from '../services/product.service';
import { Product } from '../models/product.model';

@Component({
  selector: 'app-products',
  standalone: false,
  styleUrl: './products.css',
  templateUrl: './products.html',
})
export class Products implements OnInit {

  private productService = inject(ProductService);

  products: Product[] = [];

  constructor(private router: Router) {}

  ngOnInit() {
    this.productService.getProductsObservable().subscribe((data) => {
      this.products = data;
    });
  }

  viewDetails(id: number) {
    this.router.navigate(['/products', id]);
  }

  deleteProduct(id: number): void {
    this.productService.deleteProduct(id);

    this.productService.getProductsObservable().subscribe((data) => {
      this.products = data;
    });
  }

}