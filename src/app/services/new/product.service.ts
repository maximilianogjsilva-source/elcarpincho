import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { Product, ProductSave } from '../../models/new/product';

@Injectable({
  providedIn: 'root'
})
export class ProductService {

  constructor(private http: HttpClient) { }

  private url = "http://localhost:8080/demo/product";

  listAll(): Observable<Product[]> {
    return this.http.get<Product[]>(`${this.url}/get-all`);
  }

  save(productSave: ProductSave, file: File): Observable<Product> {

    const formData = new FormData();

    const productBlob = new Blob(
      [JSON.stringify(productSave)],
      { type: 'application/json' }
    )

    formData.append('product', productBlob);
    formData.append('image', file);

    return this.http.post<Product>(`${this.url}/save`, formData);
  }

  update(product: Product): Observable<Product> {
    return this.http.put<Product>(`${this.url}/update`, product);
  }

  getById(id: number): Observable<Product> {
    return this.http.get<Product>(`${this.url}/find-by-id/${id}`);
  }

  getByName(name: string): Observable<Product> {
    return this.http.get<Product>(`${this.url}/find-by-name?name=${name}`);
  }

  getByCategory(category: string): Observable<Product> {
    return this.http.get<Product>(`${this.url}/find-by-category?category=${category}`);
  }

  deleteById(id: number): Observable<Product> {
    return this.http.delete<Product>(`${this.url}/delete/${id}`);
  }


}
