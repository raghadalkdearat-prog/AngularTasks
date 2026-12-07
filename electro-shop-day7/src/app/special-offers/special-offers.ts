import { Component, inject, OnInit, signal } from '@angular/core';
import { ProductService } from '../services/product.service';
import { Product } from '../models/product.model';

@Component({
  selector: 'app-special-offers',
  standalone: false,
  templateUrl: './special-offers.html',
  styleUrl: './special-offers.css'
})
export class SpecialOffers implements OnInit {

  private productService = inject(ProductService);

  offers = signal<Product[]>([]);

  electronicsCategories: string[] = [
    'laptops',
    'smartphones',
    'tablets',
    'mobile-accessories'
  ];

  ngOnInit(): void {
    this.productService.getProducts().subscribe(response => {

      this.offers.set(
        response.products.filter(product =>
          this.electronicsCategories.includes(product.category)
          && product.discountPercentage > 0
        )
      );

    });
  }

  calculateFinalPrice(product: Product): number {
    return product.price -
      (product.price * product.discountPercentage / 100);
  }
}