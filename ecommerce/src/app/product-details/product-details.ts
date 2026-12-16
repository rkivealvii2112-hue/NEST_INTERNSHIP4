import { Component, DestroyRef, OnInit, inject, signal } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { Api, ProductItem } from '../api';

@Component({
  imports: [RouterLink],
  selector: 'app-product-details',
  styleUrl: './product-details.css',
  templateUrl: './product-details.html',
})
export class ProductDetails implements OnInit {
  private readonly route = inject(ActivatedRoute);
  private readonly apiService = inject(Api);
  private readonly destroyRef = inject(DestroyRef);

  product = signal<ProductItem | null>(null);
  loading = signal<boolean>(true);
  error = signal<string | null>(null);

  ngOnInit() {
    this.route.paramMap
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe((params) => {
        const id = params.get('id');
        if (!id) {
          this.error.set('Product not found.');
          this.loading.set(false);
          return;
        }
        this.loadProduct(id);
      });
  }

  private loadProduct(id: string) {
    this.loading.set(true);
    this.error.set(null);

    this.apiService.getProductById(id).subscribe({
      next: (item) => {
        if (!item) {
          this.error.set('Product not found.');
          this.loading.set(false);
          return;
        }
        this.product.set(item);
        this.loading.set(false);
      },
      error: () => {
        this.error.set('Unable to load product details.');
        this.loading.set(false);
      },
    });
  }
}
