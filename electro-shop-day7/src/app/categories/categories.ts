import { Component, inject, OnInit } from '@angular/core';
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

  categories: string[] = [];
  selectedCategory: string = '';
  filteredProducts: Product[] = [];

  ngOnInit(): void {
    this.categories = this.productService.getCategories();

    if (this.categories.length > 0) {
      this.selectCategory(this.categories[0]);
    }
  }

  selectCategory(category: string): void {
    this.selectedCategory = category;

    this.filteredProducts =
      this.productService.getProductsByCategory(category);
  }

  getCategoryCount(category: string): number {
    return this.productService.getProductsByCategory(category).length;
  }

}