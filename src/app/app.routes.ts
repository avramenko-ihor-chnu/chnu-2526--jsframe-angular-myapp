import { Routes } from "@angular/router";
import { NewsFeed } from "./news-feed/news-feed";
import { authGuard } from "../app/guards/auth.guard";
import { guestGuard } from "../app/guards/guest.guard";
import { Login } from "./login/login";
import { UserProfile } from "./user-profile/user-profile";

export const routes: Routes = [
  { path: "", component: NewsFeed, title: "Home Page" },
  { path: "news", component: NewsFeed, title: "News" },
  {
    path: "login",
    component: Login,
    title: "Login",
    canActivate: [guestGuard],
  },
  {
    path: "profile",
    component: UserProfile,
    title: "Profile",
    canActivate: [authGuard],
  },
];
