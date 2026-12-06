import { Component, inject, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { ProductService } from '../services/product.service';
import { Product } from '../models/product.model';

@Component({
  selector: 'app-product-details',
  standalone: false,
  templateUrl: './product-details.html',
  styleUrl: './product-details.css'
})
export class ProductDetails implements OnInit {

  private productService = inject(ProductService);
  private route = inject(ActivatedRoute);

  productId: number = 0;
  selectedProduct: Product | undefined;
  finalPrice: number = 0;

  ngOnInit(): void {

    this.productId = Number(this.route.snapshot.paramMap.get('id'));

    this.selectedProduct =
      this.productService.getProductById(this.productId);

    if (this.selectedProduct) {
      this.finalPrice = this.selectedProduct.price -
        (this.selectedProduct.price * this.selectedProduct.discount / 100);
    }
  }
}