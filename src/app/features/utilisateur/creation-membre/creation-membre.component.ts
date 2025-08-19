import { Component, OnInit, inject } from '@angular/core';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { HttpClient } from '@angular/common/http';
import { CommonModule } from '@angular/common';
import { AuthService } from '../../../services/auth-service.service';

@Component({
  selector: 'app-creation-membre',
  imports: [ReactiveFormsModule, CommonModule],
  templateUrl: './creation-membre.component.html',
  styleUrls: ['./creation-membre.component.css']
})
export class CreationMembreComponent implements OnInit {
  fb = inject(FormBuilder);
  http = inject(HttpClient);
  authService = inject(AuthService);

  membreForm!: FormGroup;
  motDePasseGenere: string | null = null;
  erreur: string | null = null;

  ngOnInit() {
    this.membreForm = this.fb.group({
      pseudo: ['', Validators.required],
      email: ['', [Validators.required, Validators.email]],
      genre: ['', Validators.required],
      dateAnniversaire: ['', Validators.required],
      elo: [0, [Validators.required, Validators.min(0)]],
    });
  }

  // Getter pour utiliser directement la méthode du service dans le template
  get isCheckMate(): boolean {
    return this.authService.isCheckMate();
  }

onSubmit() {
  if (this.membreForm.invalid) return;

  const formValue = this.membreForm.value;

  const dto = {
  ...this.membreForm.value,
  // garder la date telle quelle
  dateAnniversaire: this.membreForm.value.dateAnniversaire || null
};

  this.http.post<{ message: string; motDePasse: string }>(
    'https://localhost:7141/api/Auth/register',
    dto
  ).subscribe({
    next: res => {
      this.motDePasseGenere = res.motDePasse;
      this.erreur = null;
      this.membreForm.reset();
    },
    error: err => {
      if (err.error?.errors) {
        this.erreur = Object.values(err.error.errors).flat().join(' ');
      } else if (err.error?.message) {
        this.erreur = err.error.message;
      } else if (typeof err.error === 'string') {
        this.erreur = err.error;
      } else {
        this.erreur = `Erreur ${err.status}: ${err.statusText || 'Erreur lors de la création'}`;
      }
      this.motDePasseGenere = null;
      }
    });
  }

}