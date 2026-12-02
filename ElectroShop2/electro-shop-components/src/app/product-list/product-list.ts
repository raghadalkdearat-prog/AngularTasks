import { Component, Output } from '@angular/core';

@Component({
  selector: 'app-product-list',
  standalone: false,
  styleUrl: './product-list.css',
  templateUrl: './product-list.html',
})
export class ProductList {
  
products: {
  id: number;
  name: string;
  price: number;
  category: string;
  description: string;
  image: string;
  isAvailable: boolean;
  discount: number;
}[] = [

  {
    id: 1,
    name: 'Smartphone',
    price: 450,
    category: 'Electronics',
    description: 'A high-end smartphone with a sleek design.',
    image: 'https://tse1.mm.bing.net/th/id/OIP.t_n2Vf_U8WmgoyXbwuDa2QHaHa',
    isAvailable: true,
    discount: 0
  },

  {
    id: 2,
    name: 'Laptop',
    price: 850,
    category: 'Electronics',
    description: 'A powerful laptop for work and play.',
    image: 'https://tse3.mm.bing.net/th/id/OIP.dauQwoxT_rJzuTjmF3bdjQHaHa',
    isAvailable: true,
    discount: 15
  },

  {
    id: 3,
    name: 'Headphones',
    price: 120,
    category: 'Accessories',
    description: 'Noise-cancelling headphones for immersive sound.',
    image: 'https://tse4.mm.bing.net/th/id/OIP.nE_uoT22bff3E1QQdXdeTgHaHa',
    isAvailable: false,
    discount: 10
  },

  {
    id: 4,
    name: 'Smart Watch',
    price: 180,
    category: 'Accessories',
    description: 'A stylish smartwatch with fitness tracking features.',
    image: 'https://manuals.plus/wp-content/uploads/2023/08/fitbit-Sense-2-Smart-Watch.png',
    isAvailable: true,
    discount: 20
  },

  {
    id: 5,
    name: 'Keyboard',
    price: 65,
    category: 'Accessories',
    description: 'Mechanical keyboard.',
    image: 'https://p.globalsources.com/IMAGES/PDT/B5914229117/Mechanical-keyboard.jpg',
    isAvailable: true,
    discount: 0
  },

  {
    id: 6,
    name: 'Tablet',
    price: 300,
    category: 'Electronics',
    description: 'A lightweight tablet for everyday use.',
    image: 'https://eg.jumia.is/unsafe/fit-in/680x680/filters:fill(white)/product/96/8100431/1.jpg?8419',
    isAvailable: false,
    discount: 5
  },

  {
    id: 7,
    name: 'Gaming Mouse',
    price: 45,
    category: 'Accessories',
    description: 'A high-performance gaming mouse.',
    image: 'https://images-na.ssl-images-amazon.com/images/I/61QXVSF6bLL._AC_SL1500_.jpg',
    isAvailable: true,
    discount: 10
  },

  {
    id: 8,
    name: 'Monitor',
    price: 220,
    category: 'Electronics',
    description: 'A high-resolution computer monitor.',
    image: 'https://tse2.mm.bing.net/th/id/OIP.OdgTJ0-RTSLVUfjZYIRorAHaF7?r=0&w=600&h=480&rs=1&pid=ImgDetMain&o=7&rm=3',
    isAvailable: false,
    discount: 0
  }

];

orderStatus: string = 'Pending';
selectedCategory: string = 'All Products';


alertMessage(name: string) {
  alert(name + ' added to cart!');
}

  
}
