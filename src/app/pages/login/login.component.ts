import { Component } from '@angular/core';
import { AuthService } from '../../services/auth.service';
import { ToastrService } from '../../services/toastr.service';
import { Router } from '@angular/router';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [ReactiveFormsModule, CommonModule],
  templateUrl: './login.component.html',
  styleUrl: './login.component.css'
})
export class LoginComponent {
  constructor(private router: Router, private authService: AuthService, private toastr: ToastrService) {}
  busy = false;
  
  loginForm = new FormGroup({
    'email': new FormControl('', [Validators.required, Validators.email]),
    'password': new FormControl('', [Validators.required])
  });

  signIn() {
    if (this.loginForm.invalid) {
      this.toastr.error('Please enter valid email and password');
      return;
    }

    this.busy = true;
    const email: string = this.loginForm.value.email as string;
    const password: string = this.loginForm.value.password as string;

    this.authService.login(email, password)
    .subscribe({
      next: (res) => {
        this.busy = false;
        this.toastr.success('Login successful');
        this.router.navigate(['/page/dashboard']);
      },
      error: (error) => {
        console.error('Login error:', error);
        this.busy = false;
        this.toastr.error(`${error.error?.message || 'Login failed. Please check your credentials.'}`);
      }
    });
  }
}
