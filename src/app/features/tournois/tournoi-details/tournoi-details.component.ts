import { Component, inject } from '@angular/core';
import { TournoiService, Tournoi } from '../../../services/tournoi.service';
import { ActivatedRoute } from '@angular/router';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';

@Component({
  selector: 'app-tournoi-details',
  imports: [CommonModule],
  templateUrl: './tournoi-details.component.html',
  styleUrl: './tournoi-details.component.css'
})
export class TournoiDetailsComponent {
  route = inject(ActivatedRoute);
  tournoiService = inject(TournoiService);
  private router = inject(Router);

  tournoi: Tournoi | null = null;

  ngOnInit() {
    const idParam = this.route.snapshot.paramMap.get('id');
    const id = idParam ? Number(idParam) : null;

    if (!id || isNaN(id)) {
      console.error('ID de tournoi invalide :', idParam);
      return;
    }
    this.tournoiService.getTournoiById(id).subscribe({
      next: res => this.tournoi = res,
      error: err => console.error('Erreur chargement tournoi', err)
    });
  }

sinscrire() {
  if (!this.tournoi?.id) {
    alert('Tournoi introuvable');
    return;
  }

  this.tournoiService.inscrireAuTournoi(this.tournoi.id).subscribe({
    next: () => {
      alert('Inscription réussie !');
        this.router.navigate(['/tournois']);
    },
    error: err => {
      alert('Erreur lors de l\'inscription : ' + (err.error?.error || err.message));
      console.error('Détails erreur inscription:', err);
    }
  });
}
desinscrire(tournoiId: number) {
  if (confirm("Voulez-vous vraiment vous désinscrire de ce tournoi ?")) {
    this.tournoiService.desinscrireDuTournoi(tournoiId).subscribe({
      next: () => {
        alert("Désinscription réussie : " ); },
      error: (err) => {
        console.error("Erreur lors de la désinscription", err);
        alert("Impossible de se désinscrire pour le moment.");
      }
    });
  }
}

  goBack() {
    this.router.navigate(['/tournois']);
  }
}

