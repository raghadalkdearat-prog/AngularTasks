import { Component, inject, OnInit } from '@angular/core';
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

  offers: Product[] = [];

  ngOnInit(): void {
    this.offers = this.productService.getDiscountedProducts();
  }

  calculateFinalPrice(product: Product): number {
    return product.price - (product.price * product.discount / 100);
  }

}