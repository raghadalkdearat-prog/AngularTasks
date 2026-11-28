import { Component,Input, signal } from '@angular/core';

@Component({
  selector: 'app-shopping-cart',
  standalone: false,
  styleUrl: './shopping-cart.css',
  templateUrl: './shopping-cart.html',
})
export class ShoppingCart {
   @Input() productName: string = '';
@Input() quantity: number = 0;
@Input() productPrice: number = 0;

calculateTotal(): number {
  return this.productPrice * this.quantity;
}

}
