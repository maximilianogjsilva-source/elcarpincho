import { Component, Input } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Product, ProductBuilder } from '../../models/product';
import { ProductService } from '../../services/product.service';
import { ActivatedRoute, RouterModule } from '@angular/router';
import { HttpParams } from '@angular/common/http';

@Component({
  selector: 'app-admi-db',
  imports: [FormsModule, RouterModule],
  templateUrl: './admi-db.component.html',
  styleUrl: './admi-db.component.css',
})
export class AdmiDBComponent {
  @Input() product!: Product;

  constructor(private productService: ProductService, private route: ActivatedRoute) {
    this.product = new ProductBuilder().build();

    //Se recupera el parametro {id:id}
    this.route.queryParams.subscribe((params) => {
      //Se usa el productService para recuperar el product
      this.productService.getById(params['id']).subscribe((data) => {
        this.product = data;
      });
    });
  }

  show() {
    console.log(this.product);
    console.log(
      `${this.product.id}; ${this.product.title}; ${this.product.srcImg}; ${this.product.description}; ${this.product.price};`
    );
    if (this.product.id != null) {
      this.productService.getById(this.product.id).subscribe((data) => {
        this.product = data
      });
    }
  }

  modify() {
    if (this.product.id != null) {
      this.productService.edit(this.product.id, this.product).subscribe((data) => {
        this.product = data;
        console.log(`Se actualizo el producto con ID: ${data.id}`);
      });
    }
  }

  add() {
    if (this.product.id == null) {
      this.productService.add(this.product).subscribe((data) => {
        this.product = data;
        console.log(`Se creo el producto con ID: ${data.id}`);
      });
    } else {
      this.product = new Product(null, "", "", "", 0);
    }
  }

  delete() {
    if (this.product.id != null) {
      this.productService.deleteById(this.product.id).subscribe((data) => {
        console.log(`Se elimino el producto con ID: ${data.id}`)
      });
    }
  }

}
