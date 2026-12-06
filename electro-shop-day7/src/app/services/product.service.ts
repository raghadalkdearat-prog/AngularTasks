import { Injectable } from '@angular/core';
import { Product } from '../models/product.model';
@Injectable({
  providedIn: 'root'
})
export class ProductService {
private products: Product[] = [
  {
    id: 1,
    name: 'Dell Laptop',
    description: 'High performance laptop for work and study',
    price: 850,
    category: 'Laptops',
image: 'https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=600',    isAvailable: true,
    discount: 15
  },
  {
    id: 2,
    name: 'HP Laptop',
    description: 'Lightweight laptop with long battery life',
    price: 650,
    category: 'Laptops',
image: 'https://images.unsplash.com/photo-1588872657578-7efd1f1555ed?w=600',    isAvailable: true,
    discount: 0
  },
  {
    id: 3,
    name: 'iPhone 15',
    description: 'Smartphone with advanced camera and display',
    price: 750,
    category: 'Smartphones',
image: 'https://commons.wikimedia.org/wiki/Special:FilePath/Back_of_iPhone_15.jpg',    isAvailable: true,
    discount: 10
  },
  {
    id: 4,
    name: 'Samsung Galaxy S24',
    description: 'Powerful smartphone with high quality display',
    price: 700,
    category: 'Smartphones',
image: 'https://images.unsplash.com/photo-1610945265064-0e34e5519bbf?w=600',    isAvailable: false,
    discount: 5
  },
  {
    id: 5,
    name: 'Wireless Headphones',
    description: 'Wireless headphones with noise cancellation',
    price: 120,
    category: 'Accessories',
image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=600',
    isAvailable: true,
    discount: 20
  },
  {
    id: 6,
    name: 'Wireless Mouse',
    description: 'Comfortable and precise wireless mouse',
    price: 25,
    category: 'Accessories',
image: 'https://images.unsplash.com/photo-1527814050087-3793815479db?w=600',
    isAvailable: true,
    discount: 0
  },
  {
    id: 7,
    name: 'Mechanical Keyboard',
    description: 'Mechanical keyboard with RGB lighting',
    price: 65,
    category: 'Accessories',
image: 'https://images.unsplash.com/photo-1587829741301-dc798b83add3?w=600',
    isAvailable: false,
    discount: 0
  },
  {
    id: 8,
    name: 'PlayStation 5',
    description: 'Next generation gaming console',
    price: 450,
    category: 'Gaming',
image: 'https://commons.wikimedia.org/wiki/Special:FilePath/Playstation_5.jpg',
    isAvailable: true,
    discount: 10
  },
  {
    id: 9,
    name: 'Gaming Monitor',
    description: 'High resolution monitor with fast refresh rate',
    price: 280,
    category: 'Gaming',
image: 'https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?w=600',
    isAvailable: true,
    discount: 25
  },
  {
    id: 10,
    name: 'Gaming Controller',
    description: 'Wireless controller for gaming consoles',
    price: 55,
    category: 'Gaming',
image: 'https://commons.wikimedia.org/wiki/Special:FilePath/PS5_Controller_7.jpg',
    isAvailable: false,
    discount: 0
  },
  {
    id: 11,
    name: 'Smart TV',
    description: '55 inch smart television with 4K resolution',
    price: 500,
    category: 'Home Appliances',
image: 'https://images.unsplash.com/photo-1593359677879-a4bb92f829d1?w=600',
    isAvailable: true,
    discount: 30
  },
  {
    id: 12,
    name: 'Air Fryer',
    description: 'Digital air fryer for healthy cooking',
    price: 95,
    category: 'Home Appliances',
image: 'https://images.unsplash.com/photo-1626143508000-4b6d4f1b3e77?w=600',    isAvailable: true,
    discount: 15
  }
]

getProducts(): Product[] {
  return this.products;

}
getProductById(id: number): Product | undefined {
  return this.products.find(product => product.id === id);
}

getCategories(): string[] {
  const categories = this.products.map(product => product.category);
  return Array.from(new Set(categories));

}

getProductsByCategory(category: string): Product[] {
  return this.products.filter(product => product.category === category);
}
getDiscountedProducts():Product[]{
    return this.products.filter(product => product.discount > 0);
}

getProductCount(): { total: number; available: number; discounted: number } {

  return {
    total: this.products.length,
    available: this.products.filter(product => product.isAvailable).length,
    discounted: this.products.filter(product => product.discount > 0).length
  };

}
}