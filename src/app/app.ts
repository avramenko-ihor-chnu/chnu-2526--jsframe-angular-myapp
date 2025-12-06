import { Component, signal } from "@angular/core";
import { RouterOutlet } from "@angular/router";
import { CommonModule } from "@angular/common";
import { NewsFeed } from "./news-feed/news-feed";
import { TopBar } from "../app/top-bar/top-bar";

@Component({
  selector: "app-root",
  imports: [RouterOutlet, CommonModule, NewsFeed, TopBar],
  templateUrl: "./app.html",
  styleUrl: "./app.css",
})
export class App {
  protected readonly title = signal("My Angular Website");
}
