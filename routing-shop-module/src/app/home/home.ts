import { Component, inject, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { ProductService } from '../services/product.service';
import { Product } from '../models/product.model';

@Component({
  selector: 'app-home',
  standalone: false,
  styleUrl: './home.css',
  templateUrl: './home.html',
})
export class Home implements OnInit {

  private productService = inject(ProductService);

  featuredProducts: Product[] = [];

  totalProducts: number = 0;
  availableProducts: number = 0;

  constructor(private router: Router) {}

  ngOnInit() {
    this.featuredProducts =
      this.productService.getProducts().slice(0, 3);

    this.productService.getProductCount().subscribe((data) => {
      this.totalProducts = data.total;
      this.availableProducts = data.available;
    });
  }

  goToProducts() {
    this.router.navigate(['/products']);
  }

  goTocategories() {
    this.router.navigate(['/categories']);
  }

}