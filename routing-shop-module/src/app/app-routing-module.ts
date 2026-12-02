import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { Home } from './home/home';
import { Products } from './products/products';
import { ProductDetails } from './product-details/product-details';
import { Categories } from './categories/categories';
import { NotFound } from './not-found/not-found';
import { AddProduct } from './add-product/add-product';

const routes: Routes = [
  { path: 'home', component: Home },
  { path: 'products', component: Products },
  { path: 'products/:id', component: ProductDetails },
  { path: '', redirectTo: 'home', pathMatch: 'full' },
  { path: 'categories', component: Categories },
  { path: 'add-product', component: AddProduct },
  { path: '**', component: NotFound }
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }