import { Component } from '@angular/core';
import { ProductService } from '../../services/product.service';
import { Product } from '../../models/product';
import { Router, RouterModule } from '@angular/router';

@Component({
  selector: 'app-product-table',
  imports: [RouterModule],
  templateUrl: './product-table.component.html',
  styleUrl: './product-table.component.css'
})
export class ProductTableComponent {

  listProducts!:Product[];

  constructor(private productService: ProductService, private route: Router){
    this.productService.listAll().subscribe((data)=>{
      this.listProducts = data;
    });
  }

  toAdmiDB(){
    this.route.navigateByUrl('/admi-db');
  }

}
