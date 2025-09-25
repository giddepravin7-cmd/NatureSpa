import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { CommonModule } from '@angular/common';
import { MainComponent } from './main/main.component';
import { ServicesHairComponent } from './service-hair/service-hair.component';
import { ProductComponent } from './product/product.component';
import { GalleryComponent } from './gallery/gallery.component';
import { ContactComponent } from './contact/contact.component';



const routes : Routes = [

    { path: '', component:MainComponent,pathMatch:'full'},
    { path: 'services', component:ServicesHairComponent},
    { path: 'product', component:ProductComponent},
    { path: 'gallery', component:GalleryComponent},
    { path: 'contact', component:ContactComponent}
]


@NgModule({
  declarations: [],
  imports: [ RouterModule.forRoot(routes, {
    scrollPositionRestoration:'enabled',
    anchorScrolling:'enabled'
  })],
  exports: [RouterModule]
})
export class AppRoutingModule { }
