import { Component } from '@angular/core';

@Component({
  selector: 'app-product',
  templateUrl: './product.component.html',
  styleUrls: ['./product.component.css']
})
export class ProductComponent {
  brands = [
    {
      logo: 'assets/images/JanssenCosmetics.webp',
      name: 'Janssen Cosmetics',
      description: 'German cosmeceutical brand combining pharmaceutical-grade actives with natural extracts for high-performance skincare.',
      products: ['Product 1', 'Product 2', 'Product 3']
    },
    {
      logo: 'assets/images/Thalgo.webp',
      name: 'Thalgo',
      description: 'Blends French cosmetology with marine ingredients for revitalizing and hydrating skin.',
      products: ['Product 1', 'Product 2', 'Product 3']
    },
    {
      logo: 'assets/images/AromaTreasures.webp',
      name: 'Aroma Treasures',
      description: 'Essential oils, skincare, and wellness products rooted in aromatherapy and natural plant extracts.',
      products: ['Product 1', 'Product 2', 'Product 3']
    },
    {
      logo: 'assets/images/Skeyndor.webp',
      name: 'Skeyndor',
      description: 'Premium Spanish skincare brand delivering hydration and anti-aging results.',
      products: ['Product 1', 'Product 2', 'Product 3']
    },
    {
      logo: 'assets/images/Matrix.webp',
      name: 'Matrix',
      description: 'Advanced haircare with bond-strengthening technologies, delivering transformative results.',
      products: ['Product 1', 'Product 2', 'Product 3']
    },
    {
      logo: 'assets/images/L’OréalProfessionnel.webp',
      name: 'L’Oréal Professionnel',
      description: 'French hair artistry merged with scientific innovation for salon-quality hair treatments.',
      products: ['Product 1', 'Product 2', 'Product 3']
    },
    {
      logo: 'assets/images/MACCosmetics.webp',
      name: 'MAC Cosmetics',
      description: 'Global makeup brand known for rich pigments, flawless finishes, and inclusive formulas.',
      products: ['Product 1', 'Product 2', 'Product 3']
    },
    {
      logo: 'assets/images/Clinique.webp',
      name: 'Clinique',
      description: 'Dermatologist-developed skincare and cosmetics brand focusing on allergy-tested and fragrance-free formulations.',
      products: ['Moisturizer', 'Foundation', 'Cleansing Balm']
    },
    {
      logo: 'assets/images/EsteeLauder.webp',
      name: 'Estée Lauder',
      description: 'Luxury beauty brand delivering premium skincare, makeup, and fragrance innovations trusted worldwide.',
      products: ['Serum', 'Lipstick', 'Eye Cream']
    }
  ];
}
