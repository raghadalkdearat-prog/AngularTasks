import { Component, inject } from '@angular/core';
import { CartService } from '../services/cart.service';
import { OrderService } from '../services/order.service';
import { Router } from '@angular/router';


@Component({
  selector: 'app-checkout',
  standalone: false,
  templateUrl: './checkout.html',
  styleUrl: './checkout.css'
})
export class Checkout {

  cartService = inject(CartService);
  private orderService = inject(OrderService);
  private router = inject(Router);
  

  cartItems = this.cartService.cartItems;

  isSubmitting = false;

  customer = {
    fullName: '',
    email: '',
    phone: '',
    address: ''
  };

  confirmOrder(): void {

    if (this.isSubmitting || this.cartItems().length === 0) {
      return;
    }

    this.isSubmitting = true;

    const order = {
      userId: 1,
      products: this.cartItems().map(item => ({
        id: item.product.id,
        quantity: item.quantity
      }))
    };

    this.orderService.placeOrder(order).subscribe({

      next: response => {

        this.orderService.orderDetails.set({
          orderId: response.id,
          customer: { ...this.customer },
          products: this.cartItems(),
          total: this.cartService.getTotal()
        });

        this.cartService.clearCart();

        this.router.navigate(['/order-confirmation']);
      },

      error: () => {
        this.isSubmitting = false;
        alert('Order failed. Please try again.');
      }

    });

  }

}