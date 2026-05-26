import { Component } from '@angular/core';
import { NavbarComponent } from "./components/navbar/navbar.component";
import { RouterModule } from '@angular/router';
import { CartService } from './services/cart.service';
import { ShoppingCartComponent } from "./components/shopping-cart/shopping-cart.component";
import { FooterComponent } from "./components/footer/footer.component";
import { Product } from './models/new/product';

@Component({
  selector: 'app-root',
  imports: [NavbarComponent, RouterModule, FooterComponent],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent {

  listProducts: Product[] = [];

  title = 'El Carpincho';

  constructor(private cartService: CartService){
    this.cartService.products.subscribe((param)=>{
      this.listProducts = param;
      console.log(this.listProducts);
    });
  }

}
