import { Routes } from '@angular/router';
import { About } from './about/about';
import { Home } from './home/home';
import { Product } from './product/product';
import { ProductDetails } from './product-details/product-details';

export const routes: Routes = [
  { path: '', component: Home, title: 'ShopSphere | Home' },
  { path: 'products', component: Product, title: 'ShopSphere | Products' },
  { path: 'products/:id', component: ProductDetails, title: 'ShopSphere | Product Details' },
  { path: 'about', component: About, title: 'ShopSphere | About Us' },
  { path: '**', redirectTo: '' },
];
