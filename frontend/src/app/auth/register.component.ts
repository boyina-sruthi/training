import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService } from '../core/auth.service';

@Component({
  selector: 'app-register',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './register.component.html'
})
export class RegisterComponent {
  name = '';
  email = '';
  password = '';
  error = '';
  message = '';

  constructor(private auth: AuthService, private router: Router) {}

  onSubmit() {
    this.error = '';
    this.message = '';
    this.auth.register(this.name, this.email, this.password).subscribe({
      next: () => {
        this.message = 'Registered successfully. You can login now.';
        setTimeout(() => this.router.navigateByUrl('/login'), 700);
      },
      error: (err) => this.error = err?.error?.message || 'Registration failed'
    });
  }
}
