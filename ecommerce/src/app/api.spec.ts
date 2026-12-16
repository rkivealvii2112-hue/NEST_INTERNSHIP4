import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';
import { Api } from './api';

describe('Api', () => {
  let service: Api;
  let httpMock: HttpTestingController;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [provideHttpClient(), provideHttpClientTesting()],
    });
    service = TestBed.inject(Api);
    httpMock = TestBed.inject(HttpTestingController);
  });

  afterEach(() => {
    httpMock.verify();
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });

  it('should fetch products and single product by id', () => {
    service.getProducts().subscribe((items) => {
      expect(items.length).toBe(1);
    });
    const listReq = httpMock.expectOne('https://fakestoreapi.com/products');
    expect(listReq.request.method).toBe('GET');
    listReq.flush([
      {
        id: 1,
        title: 'Item 1',
        price: 10,
        description: 'Desc',
        category: 'electronics',
        image: 'img.png',
      },
    ]);

    service.getProductById(1).subscribe((item) => {
      expect(item.id).toBe(1);
    });
    const itemReq = httpMock.expectOne('https://fakestoreapi.com/products/1');
    expect(itemReq.request.method).toBe('GET');
    itemReq.flush({
      id: 1,
      title: 'Item 1',
      price: 10,
      description: 'Desc',
      category: 'electronics',
      image: 'img.png',
    });
  });
});
