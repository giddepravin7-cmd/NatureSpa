import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { FormsModule, ReactiveFormsModule } from '@angular/forms'; 
import { AppComponent } from './app.component';
import { HeaderComponent } from './header/header.component';
import { heroComponent } from './hero/hero.component';
import { Herosection1Component } from './herosection1/herosection1.component';
import { Herosection2Component } from './herosection2/herosection2.component';
import { Herosection3Component } from './herosection3/herosection3.component';
import { TestimonialComponent } from './testimonial/testimonial.component';
import { FooterComponent } from './footer/footer.component';
import { ServicesHairComponent } from './service-hair/service-hair.component';
import { AppRoutingModule } from './app-routing.module';
import { MainComponent } from './main/main.component';
import { ProductComponent } from './product/product.component';
import { GalleryComponent } from './gallery/gallery.component';
import { ContactComponent } from './contact/contact.component';
import { HttpClientModule } from '@angular/common/http';

@NgModule({
  declarations: [
    AppComponent,
    HeaderComponent,
    heroComponent,
    Herosection1Component,
    Herosection2Component,
    Herosection3Component,
    TestimonialComponent,
    FooterComponent,
    ServicesHairComponent,
    MainComponent,
    ProductComponent,
    GalleryComponent,
    ContactComponent,
    
  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
    ReactiveFormsModule,
    HttpClientModule
  ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule { }
