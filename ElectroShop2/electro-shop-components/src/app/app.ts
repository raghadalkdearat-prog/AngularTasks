import { Component, signal } from '@angular/core';

@Component({
  selector: 'app-root',
  standalone: false,
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {
  protected readonly title = signal('electro-shop-components');
ProductName = signal("Laptop");
ProductDescription = signal("Dell Laptop, Core i7, 16GB RAM");
ProductPrice = signal(850);
ProductAvailability = signal(true);
selectedProductName = signal("");
selectedQuantity = signal(0);
selectedProductPrice = signal(0);


receiveCartData(data: { name: string; quantity: number }) {
  this.selectedProductName.set(data.name);
  this.selectedQuantity.set(data.quantity);
  this.selectedProductPrice.set(this.ProductPrice());
}

}
