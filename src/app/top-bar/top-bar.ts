import { Component, inject } from "@angular/core";
import { Router, RouterLink } from "@angular/router";
import { CommonModule } from "@angular/common";
import { Auth } from "../auth";

@Component({
  selector: "app-top-bar",
  imports: [RouterLink, CommonModule],
  templateUrl: "./top-bar.html",
  styleUrl: "./top-bar.css",
})
export class TopBar {
  authService = inject(Auth);
  private router = inject(Router);
  handleLogout() {
    this.authService.logout();
    this.router.navigate(["/login"]);
  }
}
