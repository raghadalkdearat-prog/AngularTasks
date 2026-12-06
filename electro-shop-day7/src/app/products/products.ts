import { Component, inject, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { ProductService } from '../services/product.service';
import { Product } from '../models/product.model';

@Component({
  selector: 'app-products',
  standalone: false,
  templateUrl: './products.html',
  styleUrl: './products.css'
})
export class Products implements OnInit {

  private productService = inject(ProductService);
  private router = inject(Router);

  products: Product[] = [];

  ngOnInit(): void {
    this.products = this.productService.getProducts();
  }

  viewDetails(id: number): void {
    this.router.navigate(['/products', id]);
  }
}