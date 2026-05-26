import { Component, ElementRef, ViewChild } from '@angular/core';

@Component({
  selector: 'app-carousel',
  imports: [],
  templateUrl: './carousel.component.html',
  styleUrl: './carousel.component.css'
})
export class CarouselComponent {

  @ViewChild('sliderDemo') slider!: ElementRef;

  nextBtn(): void {
    console.log(this.slider);
    this.slider.nativeElement.append(this.slider.nativeElement.querySelector('img:first-child'));
  }

  prevBtn(): void {
    console.log(this.slider);
    this.slider.nativeElement.prepend(this.slider.nativeElement.querySelector('img:last-child'));
  }

}
