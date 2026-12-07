import { Component, inject, OnInit, ChangeDetectorRef } from '@angular/core';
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
  private cdr = inject(ChangeDetectorRef);

  products: Product[] = [];

  electronicsCategories: string[] = [
    'laptops',
    'smartphones',
    'tablets',
    'mobile-accessories'
  ];

  ngOnInit(): void {

    this.productService.getProducts().subscribe(response => {

      this.products = response.products.filter(product =>
        this.electronicsCategories.includes(product.category)
      );

      console.log(this.products);

      this.cdr.markForCheck();

    });

  }

}