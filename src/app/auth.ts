import { computed, Injectable, signal } from "@angular/core";

@Injectable({ providedIn: "root" })
export class Auth {
  private userToken = signal<string | null>(null);
  readonly isLoggedIn = computed(() => this.userToken() !== null);

  login(token: string): void {
    this.userToken.set(token);
  }
  logout(): void {
    this.userToken.set(null);
  }
}
