import { Component,inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { Router } from '@angular/router';
import { TournoiService, Tournoi } from '../../../services/tournoi.service';
import { AuthService } from '../../../services/auth-service.service'; 

@Component({
  selector: 'app-tournoi-list',
  imports: [CommonModule, RouterModule],
  templateUrl: './tournoi-list.component.html',
  styleUrl: './tournoi-list.component.css'
})
export class TournoiListComponent {
  tournoiService = inject(TournoiService);
  tournois: Tournoi[] = [];
  auth = inject(AuthService);
  private router = inject(Router);

  ngOnInit() {
    this.tournoiService.getTournois().subscribe({
      next: res => this.tournois = res,
      error: err => console.error('Erreur chargement tournois', err)
      
    });
  }
   goBack() {
    this.router.navigate(['/login']);
  }

 
  deleteTournoi(id: number) {
  if (confirm('Confirmer la suppression ?')) {
    this.tournoiService.deleteTournoi(id).subscribe({
      next: () => {
        alert('Tournoi supprimé');
        
      },
      error: err => console.error(err)
    });
  }
}
}