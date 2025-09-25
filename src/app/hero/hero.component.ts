import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-hero',
  templateUrl: './hero.component.html',
  styleUrls: ['./hero.component.css']
})
export class heroComponent implements OnInit {
  heroImages: string[] = [
    'assets/images/slide2.webp',
    'assets/images/slide1.webp',
    'assets/images/slide3.webp'
  ];

  currentSlide: number = 0;
  slideInterval: any;

  ngOnInit(): void {
    this.startAutoSlide();
  }

  startAutoSlide(): void {
    this.slideInterval = setInterval(() => {
      this.nextSlide();
    }, 5000); // change slide every 5 seconds
  }

  nextSlide(): void {
    this.currentSlide = (this.currentSlide + 1) % this.heroImages.length;
  }

  prevSlide(): void {
    this.currentSlide = (this.currentSlide - 1 + this.heroImages.length) % this.heroImages.length;
  }

  ngOnDestroy(): void {
    clearInterval(this.slideInterval);
  }
}
