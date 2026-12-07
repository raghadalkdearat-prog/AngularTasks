import { Component, inject, OnInit, ChangeDetectorRef } from '@angular/core';
import { ProductService } from '../services/product.service';
import { Product } from '../models/product.model';

@Component({
  selector: 'app-categories',
  standalone: false,
  templateUrl: './categories.html',
  styleUrl: './categories.css'
})
export class Categories implements OnInit {

  private productService = inject(ProductService);
  private cdr = inject(ChangeDetectorRef);

  categories: string[] = [];

  electronicsCategories: string[] = [
    'laptops',
    'smartphones',
    'tablets',
    'mobile-accessories'
  ];

  selectedCategory: string = '';

  filteredProducts: Product[] = [];

  ngOnInit(): void {
    this.productService.getCategories().subscribe(response => {

      this.categories = response.filter(category =>
        this.electronicsCategories.includes(category)
      );

      this.cdr.markForCheck();
    });
  }
  

  selectCategory(category: string): void {

    this.selectedCategory = category;

    this.productService.getProductsByCategory(category)
      .subscribe(response => {

        this.filteredProducts = response.products;
        this.cdr.markForCheck();

      });
  }
}