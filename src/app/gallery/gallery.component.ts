import { Component } from '@angular/core';

@Component({
  selector: 'app-gallery',
  templateUrl: './gallery.component.html',
  styleUrls: ['./gallery.component.css']
})
export class GalleryComponent {
  images = [
    'assets/images/gallery1.webp',
    'assets/images/gallery2.webp',
    'assets/images/gallery3.webp',
    'assets/images/gallery4.webp',
    'assets/images/gallery5.webp',
    'assets/images/gallery6.webp',
    'assets/images/gallery7.webp',
    'assets/images/gallery8.webp',
    'assets/images/gallery9.webp',
    'assets/images/gallery10.webp',
    'assets/images/gallery11.webp',
    'assets/images/gallery12.webp'
  ];
}
