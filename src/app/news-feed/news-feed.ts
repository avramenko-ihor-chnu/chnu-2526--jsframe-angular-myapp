import { Component, inject } from "@angular/core";
import { CommonModule } from "@angular/common";
import { News, NewsItem } from "../news";
import { toSignal } from "@angular/core/rxjs-interop";

@Component({
  selector: "app-news-feed",
  imports: [CommonModule],
  templateUrl: "./news-feed.html",
  styleUrl: "./news-feed.css",
})
export class NewsFeed {
  private newsService = inject(News);
  news = toSignal(this.newsService.getNews(), {
    initialValue: [] as NewsItem[],
  });
}
