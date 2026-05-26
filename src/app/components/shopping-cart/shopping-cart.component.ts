import { Component, inject, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { CartService } from '../../services/cart.service';
import { Product } from '../../models/new/product';


@Component({
  selector: 'app-shopping-cart',
  imports: [CommonModule],
  templateUrl: './shopping-cart.component.html',
  styleUrl: './shopping-cart.component.css'
})
export class ShoppingCartComponent {

  listIds: number[] = [];
  listProducts: Product[] = [];

  constructor(private cartService: CartService) {
    this.cartService.products.subscribe((param)=>{
      this.listProducts = param;
      console.log(this.listProducts);
    });
  }

}
