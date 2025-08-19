import { Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { AuthService, Membre } from '../../../services/auth-service.service';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { HttpClient } from '@angular/common/http';

@Component({
  selector: 'app-profil-membre',
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './profil-membre.component.html',
  styleUrls: ['./profil-membre.component.css']
})
export class ProfilMembreComponent implements OnInit {
  authService = inject(AuthService);
  http = inject(HttpClient);
  fb = inject(FormBuilder);

  membre: Membre | null = null;
  membreForm!: FormGroup;

  erreur: string | null = null;
  succes: string | null = null;

  userId: number | null = null;

  ngOnInit() {
    this.userId = this.authService.getUserId();
    if (!this.userId) {
      this.erreur = "Utilisateur non connecté";
      return;
    }

    this.authService.getProfilMembre()?.subscribe({
      next: data => {
        this.membre = data;
        this.initForm(data);
      },
      error: err => {
        this.erreur = "Erreur chargement profil";
        console.error(err);
      }
    });
  }

  initForm(membre: Membre) {
    this.membreForm = this.fb.group({
      pseudo: [membre.pseudo, Validators.required],          // <-- ici !
      genre: [membre.genre, Validators.required],            // <-- ici aussi !
      email: [membre.email, [Validators.required, Validators.email]],
      dateAnniversaire: [membre.dateAnniversaire, Validators.required],
      elo: [membre.elo, [Validators.required, Validators.min(0)]],
      motDePasse: ['', [Validators.minLength(6)]],           // facultatif
      confirmMotDePasse: [''],
    }, { validators: this.passwordMatchValidator });

  }

  passwordMatchValidator(group: FormGroup) {
    const pwd = group.get('motDePasse')?.value;
    const confirmPwd = group.get('confirmMotDePasse')?.value;
    if (pwd || confirmPwd) {
      return pwd === confirmPwd ? null : { mismatch: true };
    }
    return null;
  }

  onSubmit() {
  if (this.membreForm.invalid || !this.userId) return;

  const formValues = this.membreForm.value;

  const updatedData = {
    Pseudo: formValues.pseudo,
    Genre: formValues.genre,
    Email: formValues.email,
    DateAnniversaire: formValues.dateAnniversaire, // vérifier que c’est bien au format 'yyyy-MM-dd'
    Elo: Number(formValues.elo),
  } as any;

  if (formValues.motDePasse) {
    updatedData.MotDePasse = formValues.motDePasse;
  }

this.http.put(`https://localhost:7141/api/Membre/${this.userId}`, updatedData, { responseType: 'text' }).subscribe({
  next: (response) => {
    console.log('Réponse API:', response); 
    this.succes = response;
    this.erreur = null;
    this.membreForm.patchValue({ motDePasse: '', confirmMotDePasse: '' });
  },
  error: err => {
    console.error('Erreur modification profil', err);
    if (err.status === 400 && err.error?.errors) {
      console.log('Détails validation API:', err.error.errors);
    }
    this.erreur = "Erreur lors de la mise à jour";
  }
});

}

}


