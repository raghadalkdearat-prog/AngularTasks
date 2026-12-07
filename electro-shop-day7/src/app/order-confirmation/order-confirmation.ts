import { Component, inject } from '@angular/core';
import { OrderService } from '../services/order.service';

@Component({
  selector: 'app-order-confirmation',
  standalone: false,
  templateUrl: './order-confirmation.html',
  styleUrl: './order-confirmation.css'
})
export class OrderConfirmation {

  private orderService = inject(OrderService);

  orderDetails = this.orderService.orderDetails;

}