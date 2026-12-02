import { Component, inject, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { ProductService } from '../services/product.service';
import { Product } from '../models/product.model';

@Component({
  selector: 'app-product-details',
  standalone: false,
  styleUrl: './product-details.css',
  templateUrl: './product-details.html',
})
export class ProductDetails implements OnInit {

  private productService = inject(ProductService);

  productId: number = 0;

  selectedProduct: Product | undefined;

  constructor(private route: ActivatedRoute) {}

  ngOnInit() {

    this.productId = Number(
      this.route.snapshot.paramMap.get('id')
    );

    this.selectedProduct =
      this.productService.getProductById(this.productId);

  }
}