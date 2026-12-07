import { Injectable, signal } from '@angular/core';
import { Product } from '../models/product.model';
import { CartItem } from '../models/cart-item.model';

@Injectable({
  providedIn: 'root'
})
export class CartService {

  cartItems = signal<CartItem[]>([]);

  addToCart(product: Product): void {

    const existingItem = this.cartItems().find(
      item => item.product.id === product.id
    );

    if (existingItem) {

      this.updateQuantity(
        product.id,
        existingItem.quantity + 1
      );

    } else if (product.stock > 0) {

      this.cartItems.update(items => [
        ...items,
        { product: product, quantity: 1 }
      ]);

    }
  }
  updateQuantity(id: number, quantity: number): void {

  this.cartItems.update(items =>
    items.map(item =>
      item.product.id === id
      && quantity >= 1
      && quantity <= item.product.stock
        ? { ...item, quantity: quantity }
        : item
    )
  );

}
removeFromCart(id: number): void {

  this.cartItems.update(items =>
    items.filter(item => item.product.id !== id)
  );

}
getSubtotal(item: CartItem): number {

  const finalPrice = item.product.price -
    (item.product.price * item.product.discountPercentage / 100);

  return finalPrice * item.quantity;

}
getTotal(): number {

  let total = 0;

  for (let item of this.cartItems()) {
    total += this.getSubtotal(item);
  }

  return total;

}
clearCart(): void {
  this.cartItems.set([]);
}

}