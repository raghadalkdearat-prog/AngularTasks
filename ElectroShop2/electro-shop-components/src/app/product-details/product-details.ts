import { Component, signal,Input, Output, EventEmitter } from '@angular/core';

@Component({
  selector: 'app-product-details',
  standalone: false,
  styleUrl: './product-details.css',
  templateUrl: './product-details.html',
})
export class ProductDetails {

@Input() ProductName: string = '';

@Input() ProductDescription: string = '';

@Input() ProductPrice: number = 0;

@Input() ProductAvailability: boolean = false;

@Output() cartData = new EventEmitter<{
  name: string;
  quantity: number;
  Productprice:number;
}>();
   productImage: string = 'https://tse3.mm.bing.net/th/id/OIP.dauQwoxT_rJzuTjmF3bdjQHaHa?r=0&rs=1&pid=ImgDetMain&o=7&rm=3';
  quantity = signal(1);
   discountPercentage: number = 10;
   
add() {
  this.quantity.update(q => q + 1);
}
delete() {
  if (this.quantity() >1) {
    this.quantity.update(q => q - 1);
  }
}
addtocart() {
  this.cartData.emit({
    name: this.ProductName,
    quantity: this.quantity(),
    Productprice:this.ProductPrice
  });
}

}
