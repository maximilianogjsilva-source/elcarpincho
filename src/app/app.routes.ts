import { Routes } from '@angular/router';
import { ProductTableComponent } from './components/product-table/product-table.component';
import { AdmiDBComponent } from './components/admi-db/admi-db.component';
import { ItemsComponent } from './components/items/items.component';
import { ShoppingCartComponent } from './components/shopping-cart/shopping-cart.component';
import { LoginComponent } from './components/login/login.component';
import { ProductComponent } from './components/product/product.component';
import { CargarComponent } from './components/cargar/cargar.component';

export const routes: Routes = [
    { path: '', component: ProductComponent }, //inicio en tabla de productos
    { path: 'table-product', component: ProductTableComponent }, //Tabla de productos
    { path: 'admi-db', component: AdmiDBComponent }, //Admin de DB products
    { path: 'item', component: ItemsComponent }, //Item detallado
    { path: 'cart', component: ShoppingCartComponent }, //Carrito de compras
    { path: 'login', component: LoginComponent }, //Form Login
    { path: 'carg-product', component: CargarComponent }, //
];
