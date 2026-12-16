import { Component, OnInit, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Api, ProductItem } from '../api';

interface CarouselSlide {
  id: number;
  title: string;
  subtitle: string;
  ctaLabel: string;
  ctaLink: string;
}

@Component({
  imports: [RouterLink],
  selector: 'app-home',
  styleUrl: './home.css',
  templateUrl: './home.html',
})
export class Home implements OnInit {
  readonly slides: CarouselSlide[] = [
    {
      id: 0,
      title: 'Welcome to ShopSphere',
      subtitle: 'Simple everyday products across apparel, jewelry, and electronics.',
      ctaLabel: 'Browse Products',
      ctaLink: '/products',
    },
    {
      id: 1,
      title: 'Curated Essentials',
      subtitle: 'Clear pricing and straightforward details for every item.',
      ctaLabel: 'View Catalog',
      ctaLink: '/products',
    },
    {
      id: 2,
      title: 'About Our Store',
      subtitle: 'Learn more about how we select and deliver our products.',
      ctaLabel: 'About Us',
      ctaLink: '/about',
    },
  ];

  featuredProducts = signal<ProductItem[]>([]);
  loading = signal<boolean>(true);

  constructor(private apiService: Api) {}

  ngOnInit() {
    this.apiService.getProducts().subscribe({
      next: (res) => {
        this.featuredProducts.set(res.slice(0, 4));
        this.loading.set(false);
      },
      error: () => {
        this.loading.set(false);
      },
    });
  }
}
