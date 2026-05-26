import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { CartService } from '../../services/cart.service';
import { ProductService } from '../../services/new/product.service';
import { Product } from '../../models/new/product';

@Component({
  selector: 'app-product',
  imports: [CommonModule, RouterModule],
  templateUrl: './product.component.html',
  styleUrl: './product.component.css'
})
export class ProductComponent {

  constructor(private productService: ProductService, private cartService: CartService) { }

  products: Product[] = [];

  productsCart: Product[] = [];

  ngOnInit(): void {
    this.productService.listAll().subscribe((data) => {
      console.log(data)
      this.products = data;
      console.log(this.products)
    })
  }

  add(product: Product) {
    this.cartService.addNewProduct(product);
  }
  enviar() {
    this.cartService.products.subscribe((param) => {
      this.productsCart = param;
    });
  }

}
