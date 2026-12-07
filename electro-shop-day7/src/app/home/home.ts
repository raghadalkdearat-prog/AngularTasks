import { Component, inject, OnInit, ChangeDetectorRef } from '@angular/core';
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
  private cdr = inject(ChangeDetectorRef);

  featuredProducts: Product[] = [];

  totalProducts = 0;
  availableProducts = 0;
  discountedProducts = 0;

  electronicsCategories: string[] = [
    'laptops',
    'smartphones',
    'tablets',
    'mobile-accessories'
  ];

  ngOnInit(): void {

    this.productService.getProducts().subscribe(response => {

      const products = response.products.filter(product =>
        this.electronicsCategories.includes(product.category)
      );

      this.featuredProducts = products.slice(0, 4);

      this.totalProducts = products.length;

      this.availableProducts = products.filter(
        product => product.stock > 0
      ).length;

      this.discountedProducts = products.filter(
        product => product.discountPercentage > 0
      ).length;

      this.cdr.markForCheck();

    });

  }

}