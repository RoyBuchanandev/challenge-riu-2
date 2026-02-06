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
    image: 'https://images.unsplash.com/photo-1504711434969-e33886168f5c?w=800&h=450&fit=crop',
    title: 'Lorem ipsum dolor sit amet consectetur adipiscing elit',
    description: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris.',
    buttonText: 'Leer más'
  };

  newsArticles = [
    {
      image: 'https://images.unsplash.com/photo-1486312338219-ce68d2c6f44d?w=400&h=225&fit=crop',
      date: '2024-02-06',
      title: 'Lorem ipsum dolor sit amet consectetur adipiscing',
      description: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.'
    },
    {
      image: 'https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=400&h=225&fit=crop',
      date: '2024-02-05',
      title: 'Sed do eiusmod tempor incididunt ut labore',
      description: 'Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.'
    },
    {
      image: 'https://images.unsplash.com/photo-1531297484001-80022131f5a1?w=400&h=225&fit=crop',
      date: '2024-02-04',
      title: 'Ut enim ad minim veniam quis nostrud',
      description: 'Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur.'
    },
    {
      image: 'https://images.unsplash.com/photo-1488590528505-98d2b5aba04b?w=400&h=225&fit=crop',
      date: '2024-02-03',
      title: 'Excepteur sint occaecat cupidatat non proident',
      description: 'Sunt in culpa qui officia deserunt mollit anim id est laborum. Sed ut perspiciatis unde omnis iste natus error.'
    },
    {
      image: 'https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=400&h=225&fit=crop',
      date: '2024-02-02',
      title: 'Nemo enim ipsam voluptatem quia voluptas',
      description: 'Neque porro quisquam est, qui dolorem ipsum quia dolor sit amet, consectetur, adipisci velit.'
    },
    {
      image: 'https://images.unsplash.com/photo-1515879218367-8466d910aaa4?w=400&h=225&fit=crop',
      date: '2024-02-01',
      title: 'Quis autem vel eum iure reprehenderit',
      description: 'Qui in ea voluptate velit esse quam nihil molestiae consequatur, vel illum qui dolorem eum fugiat.'
    }
  ];

  specialArticles = [
    {
      image: 'https://images.unsplash.com/photo-1519389950473-47ba0277781c?w=400&h=400&fit=crop',
      title: 'Lorem ipsum dolor sit amet',
      description: 'Consectetur adipiscing elit sed do eiusmod tempor'
    },
    {
      image: 'https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=400&h=400&fit=crop',
      title: 'Ut labore et dolore magna',
      description: 'Aliqua ut enim ad minim veniam quis nostrud'
    },
    {
      image: 'https://images.unsplash.com/photo-1556761175-4b46a572b786?w=400&h=400&fit=crop',
      title: 'Exercitation ullamco laboris',
      description: 'Nisi ut aliquip ex ea commodo consequat duis'
    }
  ];
}
