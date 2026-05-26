import { Component } from '@angular/core';
import { Product } from '../../models/product';
import { ActivatedRoute, RouterModule } from '@angular/router';
import { ProductService } from '../../services/product.service';
import { CommonModule } from '@angular/common';
import { CartService } from '../../services/cart.service';

@Component({
  selector: 'app-items',
  imports: [RouterModule, CommonModule],
  templateUrl: './items.component.html',
  styleUrl: './items.component.css'
})
export class ItemsComponent {

  product!: Product;

  constructor(private route: ActivatedRoute, private productService: ProductService, private cartService: CartService){
    //recuperamos los parametros
    this.route.queryParams.subscribe((params)=>{
      //usamos el parametro {id} para buscar el producto con el productService
      this.productService.getById(params['id']).subscribe((data)=>{
        this.product = data;
      });
    });
  }

}
