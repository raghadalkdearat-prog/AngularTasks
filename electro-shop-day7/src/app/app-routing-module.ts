import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { Categories } from './categories/categories';
import { NotFound } from './not-found/not-found';
import { SpecialOffers } from './special-offers/special-offers';
import { ProductDetails } from './product-details/product-details';
import { Home } from './home/home';
import{Products} from './products/products';
import { ShoppingCart } from './shopping-cart/shopping-cart';
import { Checkout } from './checkout/checkout';
import { OrderConfirmation } from './order-confirmation/order-confirmation';

const routes: Routes = [
    { path: 'home', component: Home },
    { path: 'products', component: Products },
    { path: 'products/:id', component: ProductDetails },
    { path: 'special-offers', component: SpecialOffers },
    { path: 'categories', component: Categories },
    { path: 'shopping-cart', component: ShoppingCart },
    { path: 'checkout', component: Checkout },
    { path: 'order-confirmation', component: OrderConfirmation },
    { path: '', redirectTo: '/home', pathMatch: 'full' },
    { path: '**', component: NotFound }
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
