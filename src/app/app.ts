import { Component } from '@angular/core';
import { FeaturedCardComponent } from './components/featured-card/featured-card';
import { ArticleCardComponent } from './components/article-card/article-card';
import { OverlayCardComponent } from './components/overlay-card/overlay-card';

@Component({
  selector: 'app-root',
  imports: [FeaturedCardComponent, ArticleCardComponent, OverlayCardComponent],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  // Mock data for demonstration
  featuredArticle = {
    image: '/riu_hero_resort_1770410245195.png',
    title: 'Lorem ipsum dolor sit amet consectetur adipiscing elit',
    description: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris.',
    buttonText: 'Leer más'
  };

  newsArticles = [
    {
      image: '/riu_beach_resort_1770410260136.png',
      date: '2024-02-06',
      title: 'Lorem ipsum dolor sit amet consectetur adipiscing',
      description: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.'
    },
    {
      image: '/riu_pool_sunset_1770410274373.png',
      date: '2024-02-05',
      title: 'Sed do eiusmod tempor incididunt ut labore',
      description: 'Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.'
    },
    {
      image: '/riu_room_luxury_1770410319209.png',
      date: '2024-02-04',
      title: 'Ut enim ad minim veniam quis nostrud',
      description: 'Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur.'
    },
    {
      image: 'https://images.unsplash.com/photo-1571896349842-33c89424de2d?w=400&h=225&fit=crop',
      date: '2024-02-03',
      title: 'Excepteur sint occaecat cupidatat non proident',
      description: 'Sunt in culpa qui officia deserunt mollit anim id est laborum. Sed ut perspiciatis unde omnis iste natus error.'
    },
    {
      image: 'https://images.unsplash.com/photo-1582719508461-905c673771fd?w=400&h=225&fit=crop',
      date: '2024-02-02',
      title: 'Nemo enim ipsam voluptatem quia voluptas',
      description: 'Neque porro quisquam est, qui dolorem ipsum quia dolor sit amet, consectetur, adipisci velit.'
    },
    {
      image: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?w=400&h=225&fit=crop',
      date: '2024-02-01',
      title: 'Quis autem vel eum iure reprehenderit',
      description: 'Qui in ea voluptate velit esse quam nihil molestiae consequatur, vel illum qui dolorem eum fugiat.'
    }
  ];

  specialArticles = [
    {
      image: '/riu_restaurant_1770410333687.png',
      title: 'Lorem ipsum dolor sit amet',
      description: 'Consectetur adipiscing elit sed do eiusmod tempor'
    },
    {
      image: '/riu_spa_1770410348797.png',
      title: 'Ut labore et dolore magna',
      description: 'Aliqua ut enim ad minim veniam quis nostrud'
    },
    {
      image: 'https://images.unsplash.com/photo-1571003123894-1f0594d2b5d9?w=400&h=400&fit=crop',
      title: 'Exercitation ullamco laboris',
      description: 'Nisi ut aliquip ex ea commodo consequat duis'
    },
    {
      image: 'https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?w=400&h=400&fit=crop',
      title: 'Duis aute irure dolor',
      description: 'In reprehenderit in voluptate velit esse cillum'
    }
  ];
}
