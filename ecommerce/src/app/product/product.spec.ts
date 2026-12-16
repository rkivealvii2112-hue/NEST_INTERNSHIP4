import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { Product } from './product';

describe('Product', () => {
  let component: Product;
  let fixture: ComponentFixture<Product>;
  let httpMock: HttpTestingController;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Product],
      providers: [provideHttpClient(), provideHttpClientTesting(), provideRouter([])],
    }).compileComponents();

    httpMock = TestBed.inject(HttpTestingController);
    fixture = TestBed.createComponent(Product);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create and render a View Details button for each product', () => {
    const req = httpMock.expectOne('https://fakestoreapi.com/products');
    req.flush([
      {
        id: 7,
        title: 'Test Ring',
        price: 9.99,
        description: 'Silver ring',
        category: 'jewelery',
        image: 'https://example.com/ring.png',
      },
    ]);
    fixture.detectChanges();

    expect(component).toBeTruthy();
    const compiled = fixture.nativeElement as HTMLElement;
    const detailBtn = compiled.querySelector('a.btn[href="/products/7"]');
    expect(detailBtn?.textContent?.trim()).toBe('View Details');
  });
});
