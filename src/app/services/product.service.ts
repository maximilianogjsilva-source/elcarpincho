import { Injectable } from '@angular/core';
import { Product } from '../models/product';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
    providedIn: 'root'
})
export class ProductService {

    constructor(private http: HttpClient) { }

    private url = "http://localhost:8060/demo";


    listAll(): Observable<Product[]> {
        return this.http.get<Product[]>(`${this.url}/list-items`);
    }

    getById(id: number): Observable<Product> {
        return this.http.get<Product>(`${this.url}/get-id/${id}`);
    }

    add(product: Product): Observable<Product> {
        console.log(`${this.url}/add-item \n ${product}`);
        return this.http.post<Product>(`${this.url}/add-item`, product);
    }

    edit(id: number, product: Product): Observable<Product> {
        return this.http.put<Product>(`${this.url}/update/${id}`, product);
    }

    deleteById(id: number): Observable<Product> {
        return this.http.delete<Product>(`${this.url}/delete/${id}`);
    }

}
