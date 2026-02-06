import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-article-card',
  imports: [],
  templateUrl: './article-card.html',
  styleUrl: './article-card.css'
})
export class ArticleCardComponent {
  @Input() image: string = 'https://via.placeholder.com/400x225';
  @Input() imageAlt?: string;
  @Input() date: string = '2024-01-01';
  @Input() title: string = 'Article Title';
  @Input() description: string = 'Article description goes here.';
}
