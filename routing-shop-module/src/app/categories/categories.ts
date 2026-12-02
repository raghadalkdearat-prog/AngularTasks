import { Component, signal } from '@angular/core';
@Component({
  selector: 'app-categories',
  standalone: false,
  styleUrl: './categories.css',
  templateUrl: './categories.html',
})
export class Categories {
 categories = signal<string[]>([]);

isLoading = signal(true);

ngOnInit() {
  this.loadCategories();
}

loadCategories() {
  setTimeout(() => {

    this.categories.set([
      'Electronics',
      'Accessories'
    ]);

    this.isLoading.set(false);

  }, 2000);
}
}
