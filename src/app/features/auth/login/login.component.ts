import { Component, inject } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { HttpClient, HttpClientModule } from '@angular/common/http';
import { Router } from '@angular/router';

@Component({
  selector: 'app-login',
  imports: [CommonModule, ReactiveFormsModule, HttpClientModule],
  templateUrl: './login.component.html',
  styleUrl: './login.component.css'


})
export class LoginComponent {
  fb = inject(FormBuilder);
  http = inject(HttpClient);
  router = inject(Router);


  form = this.fb.group({
    identifiant: ['', Validators.required],
    MotDePasse: ['', Validators.required]
  });

  onSubmit() {
    if (this.form.invalid) return;

    this.http.post<any>('https://localhost:7141/api/Auth/login', this.form.value) // mettre url de l'api
      .subscribe({
        next: res => {
          alert('Connexion réussie !');
          localStorage.setItem('token', res.token);
           this.router.navigate(['/tournois']);
        },
        error: err => {
          alert('Erreur de connexion');
          console.error(err);
        }
      });
  }
}

