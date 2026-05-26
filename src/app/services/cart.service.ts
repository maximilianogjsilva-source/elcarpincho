import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';
import { Product } from '../models/new/product';

@Injectable({
  providedIn: 'root'
})
export class CartService {

  private cartProducts: Product[] = [];
  private _products: BehaviorSubject<Product[]> = new BehaviorSubject<Product[]>([]);

  constructor() { }

  get products(): Observable<Product[]> {
    return this._products.asObservable();
  }

  addNewProduct(product: Product): void {
    this.cartProducts.push(product);
    this._products.next(this.cartProducts);
  }

}
