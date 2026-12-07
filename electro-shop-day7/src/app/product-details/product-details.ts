import { Component, inject, OnInit, ChangeDetectorRef } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { ProductService } from '../services/product.service';
import { Product } from '../models/product.model';
import { CartService } from '../services/cart.service';

@Component({
  selector: 'app-product-details',
  standalone: false,
  templateUrl: './product-details.html',
  styleUrl: './product-details.css'
})
export class ProductDetails implements OnInit {

  private productService = inject(ProductService);
  private route = inject(ActivatedRoute);
  private cdr = inject(ChangeDetectorRef);
  private cartService = inject(CartService);

  productId: number = 0;
  selectedProduct: Product | undefined;
  finalPrice: number = 0;

  ngOnInit(): void {

    this.productId = Number(
      this.route.snapshot.paramMap.get('id')
    );

    this.productService.getProductById(this.productId)
      .subscribe(response => {

        this.selectedProduct = response;

        this.finalPrice = response.price -
          (response.price * response.discountPercentage / 100);

        this.cdr.markForCheck();
      });
  }

  addToCart(product: Product): void {
    this.cartService.addToCart(product);
    alert('Product added to cart!');
  }

}