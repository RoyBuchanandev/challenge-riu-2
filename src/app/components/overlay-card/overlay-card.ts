import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-overlay-card',
  imports: [],
  templateUrl: './overlay-card.html',
  styleUrl: './overlay-card.css'
})
export class OverlayCardComponent {
  @Input() image: string = 'https://via.placeholder.com/400x400';
  @Input() imageAlt?: string;
  @Input() title: string = 'Overlay Card Title';
  @Input() description: string = 'Overlay card description goes here.';
}
