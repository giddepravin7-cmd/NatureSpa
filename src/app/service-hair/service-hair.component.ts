import { Component } from '@angular/core';

@Component({
  selector: 'app-service-hair',
  templateUrl: './service-hair.component.html',
  styleUrls: ['./service-hair.component.css']
})
export class ServicesHairComponent {
  activeIndex: number | null = null;
  activeCategory: string | null = null;

  // Women's Hair Services
  womensHair = [
    { title: 'Basic Hair Styles', image: 'assets/images/basichairwomens.jpg', info: 'Classic and modern styles for every occasion.' },
    { title: 'Change of Style', image: 'assets/images/ChangeofStyle.jpg', info: 'Transform your look with our expert stylists.' },
    { title: 'Ironing', image: 'assets/images/Ironing.jpg', info: 'Smooth and sleek hair with professional ironing.' },
    { title: 'Blow Dry Curls', image: 'assets/images/BlowDryCurls.jpg', info: 'Get bouncy curls with our blow dry service.' },
    { title: 'Shampoo & Conditioning', image: 'assets/images/Shampoo.jpg', info: 'Refresh your hair with nourishing shampoo and conditioner.' },
    { title: 'Global Colour', image: 'assets/images/GlobalColour.jpg', info: 'Add vibrant color to your hair globally.' },
    { title: 'Root Touch Up', image: 'assets/images/RootTouchUp.jpg', info: 'Touch up your roots for a flawless finish.' },
    { title: 'Head Massage', image: 'assets/images/HeadMassage.jpg', info: 'Relax and rejuvenate with a soothing head massage.' }
  ];

  // Men’s Hair Services
  mensHair = [
    { title: 'Haircut', image: 'assets/images/haircutmen.jpg', info: 'Trendy and classic haircuts for men.' },
    // { title: 'Change of Style', image: 'assets/images/ChangeofStyle.jpg', info: 'Revamp your hairstyle with our professionals.' },
    { title: 'Beard Trim', image: 'assets/images/Beardtrim.jpg', info: 'Keep your beard neat and stylish.' },
    { title: 'Beard Styles', image: 'assets/images/BeardStyles.jpg', info: 'Experiment with various beard styles.' },
    { title: 'Global Coloring', image: 'assets/images/GlobalColoring.jpg', info: 'Full hair coloring for men with premium products.' },
    { title: 'Kids Cut', image: 'assets/images/KidsCut.jpg', info: 'Stylish and fun haircuts for kids.' },
    { title: 'Beard Color', image: 'assets/images/BeardColor.jpg', info: 'Match your beard color to your style.' },
    { title: 'Mustache Color', image: 'assets/images/MustacheColor.jpg', info: 'Enhance your mustache with safe coloring.' },
    { title: 'Shampoo & Conditioning', image: 'assets/images/Shampoomen.jpg', info: 'Cleanse and nourish men’s hair.' },
    // { title: 'Shave', image: 'assets/images/shave.jpg', info: 'Smooth, professional shaves with precision.' },
  ];

  toggleInfo(category: string, index: number) {
    if (this.activeCategory === category && this.activeIndex === index) {
      this.activeIndex = null; // collapse if clicked again
      this.activeCategory = null;
    } else {
      this.activeCategory = category;
      this.activeIndex = index;
    }
  }
}
