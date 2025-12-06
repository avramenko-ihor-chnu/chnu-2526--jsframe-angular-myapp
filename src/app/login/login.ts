import { Component, inject, signal } from "@angular/core";
import { CommonModule } from "@angular/common";
import {
  FormBuilder,
  FormGroup,
  ReactiveFormsModule,
  Validator,
  Validators,
} from "@angular/forms";
import { Auth } from "../auth";
import { Router } from "@angular/router";

@Component({
  selector: "app-login",
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: "./login.html",
  styleUrl: "./login.css",
})
export class Login {
  private fb = inject(FormBuilder);
  private authService = inject(Auth);
  private router = inject(Router);

  errorMessage = signal<string | null>(null);

  loginForm: FormGroup = this.fb.group({
    username: ["", [Validators.required]],
    password: ["", [Validators.required]],
  });

  private readonly MOCK_USERNAME = "Admin";
  private readonly MOCK_PASSWORD = "12345";
  private readonly MOCK_TOKEN = "mock-jwt-token-12345";

  onSubmit(): void {
    this.errorMessage.set(null);
    if (this.loginForm.invalid) {
      this.errorMessage.set("Please fill out both fields.");
      return;
    }
    const { username, password } = this.loginForm.value;
    if (username === this.MOCK_USERNAME && password === this.MOCK_PASSWORD) {
      this.authService.login(this.MOCK_TOKEN);
      this.router.navigate(["/profile"]);
    } else {
      this.errorMessage.set("Invalid credentials.");
    }
  }
}
