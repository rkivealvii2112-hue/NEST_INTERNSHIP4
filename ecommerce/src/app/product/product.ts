import { Component, OnInit, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Api, ProductItem } from '../api';

@Component({
  imports: [RouterLink],
  selector: 'app-product',
  styleUrl: './product.css',
  templateUrl: './product.html',
})
export class Product implements OnInit {
  cards = signal<ProductItem[]>([]);

  constructor(private apiService: Api) {}

  ngOnInit() {
    this.apiService.getProducts().subscribe((res) => {
      this.cards.set(res);
    });
  }
}
