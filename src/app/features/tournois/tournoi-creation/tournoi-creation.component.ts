import { Component ,inject} from '@angular/core';
import { FormBuilder, Validators, FormGroup, ReactiveFormsModule } from '@angular/forms';
import { HttpClient } from '@angular/common/http';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-tournoi-creation',
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './tournoi-creation.component.html',
  styleUrl: './tournoi-creation.component.css'
})
export class TournoiCreationComponent {
  fb = inject(FormBuilder);
  http = inject(HttpClient);
  router = inject(Router);

  form: FormGroup = this.fb.group({
    nom: ['', Validators.required],
    lieu: [''],
    minJoueurs: [2, [Validators.required, Validators.min(2), Validators.max(32)]],
    maxJoueurs: [2, [Validators.required, Validators.min(2), Validators.max(32)]],
    eloMin: [0],
    eloMax: [3000],
    uniquementFemmes: [false],
    dateFinInscription: ['', Validators.required],
    categories: this.fb.group({
      junior: [false],
      senior: [false],
      veteran: [false]
    })
  });

  onSubmit() {
    if (this.form.invalid) return;

    const formValue = this.form.getRawValue();

    // Construire la liste des catégories sélectionnées
    const selectedCategories: string[] = [];
    if (formValue.categories.junior) selectedCategories.push('junior');
    if (formValue.categories.senior) selectedCategories.push('senior');
    if (formValue.categories.veteran) selectedCategories.push('veteran');

    // Préparer l'objet DTO à envoyer à l'API
    const dto = {
      nom: formValue.nom,
      lieu: formValue.lieu,
      minJoueurs: formValue.minJoueurs,
      maxJoueurs: formValue.maxJoueurs,
      eloMin: formValue.eloMin || null,
      eloMax: formValue.eloMax || null,
      uniquementFemmes: formValue.uniquementFemmes,
      dateFinInscription: formValue.dateFinInscription,
      numRonde: 0,
      categories: selectedCategories
    };

    this.http.post('https://localhost:7141/api/Tournoi', dto).subscribe({
      next: () => {
        alert('Tournoi créé avec succès !');
        this.router.navigate(['/tournois']);
      },
      error: err => {
        alert('Erreur lors de la création du tournoi');
        console.error(err);
      }
    });
  }

  goBack() {
    this.router.navigate(['/tournois']);
  }
}
