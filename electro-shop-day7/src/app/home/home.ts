import { Component, inject, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { ProductService } from '../services/product.service';
import { Product } from '../models/product.model';

@Component({
  selector: 'app-home',
  standalone: false,
  templateUrl: './home.html',
  styleUrl: './home.css'
})
export class Home implements OnInit {

  private productService = inject(ProductService);
  private router = inject(Router);

  welcomeMessage: string = 'welcome to electroshop';

  storeDescription: string =
    'Discover our latest electronic products and special offers.';

  featuredProducts: Product[] = [];

  totalProducts: number = 0;
  availableProducts: number = 0;
  discountedProducts: number = 0;

  ngOnInit(): void {

    this.featuredProducts = this.productService.getProducts();

    const counts = this.productService.getProductCount();

    this.totalProducts = counts.total;
    this.availableProducts = counts.available;
    this.discountedProducts = counts.discounted;

  }

  viewDetails(id: number): void {
    this.router.navigate(['/products', id]);
  }

}