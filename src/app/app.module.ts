import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { HomeComponent } from './pages/home/home.component';
import { LoginComponent } from './pages/login/login.component';
import { RegisterComponent } from './pages/register/register.component';
import { RecoverComponent } from './pages/recover/recover.component';
import { ProfileComponent } from './pages/profile/profile.component';
import { CatalogComponent } from './pages/catalog/catalog.component';
import { CartComponent } from './pages/cart/cart.component';
import { OrdersComponent } from './pages/orders/orders.component';
import { AdminUsersComponent } from './pages/admin-users/admin-users.component';
import { AdminProductsComponent } from './pages/admin-products/admin-products.component';
import { ProductDetailComponent } from './pages/product-detail/product-detail.component';
import { ReactiveFormsModule } from '@angular/forms';
import { FormsModule } from '@angular/forms';
import { NavbarComponent } from './components/navbar/navbar.component';
import { RouterModule } from '@angular/router';
import { ReservaItemComponent } from './components/reserva-item/reserva-item.component';  



@NgModule({
  declarations: [
    AppComponent,
    HomeComponent,
    LoginComponent,
    RegisterComponent,
    RecoverComponent,
    ProfileComponent,
    CatalogComponent,
    CartComponent,
    OrdersComponent,
    AdminUsersComponent,
    AdminProductsComponent,
    ProductDetailComponent,
    NavbarComponent,
    ReservaItemComponent 
  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
    ReactiveFormsModule,
    FormsModule,
    RouterModule 
  ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule { }