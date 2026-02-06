import { Component, Input } from '@angular/core';
import { ButtonComponent } from '../button/button';

@Component({
  selector: 'app-featured-card',
  imports: [ButtonComponent],
  templateUrl: './featured-card.html',
  styleUrl: './featured-card.css'
})
export class FeaturedCardComponent {
  @Input() image: string = 'https://via.placeholder.com/800x450';
  @Input() imageAlt?: string;
  @Input() title: string = 'Featured Article Title';
  @Input() description: string = 'Featured article description goes here.';
  @Input() buttonText: string = 'Leer más';
}
