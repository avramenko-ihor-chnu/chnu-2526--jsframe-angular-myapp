import { inject, Injectable } from "@angular/core";
import { HttpClient } from "@angular/common/http";
import { Observable } from "rxjs";

export interface NewsItem {
  id: number;
  title: string;
  "read-time": string;
  published: string;
  body: string;
}

@Injectable({
  providedIn: "root",
})
export class News {
  private http = inject(HttpClient);
  private newsUrl = "/assets/news.json";
  getNews(): Observable<NewsItem[]> {
    return this.http.get<NewsItem[]>(this.newsUrl);
  }
}
