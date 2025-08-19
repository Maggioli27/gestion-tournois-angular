import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MembreService, Membre } from '../../../services/membre.service';
import { AuthService } from '../../../services/auth-service.service';

@Component({
  selector: 'app-membre-list',
  imports: [CommonModule],
  templateUrl: './membre.component.html',
  styleUrl: './membre.component.css'
})
export class MembreListComponent {
  membreService = inject(MembreService);
  auth = inject(AuthService);

  membres: Membre[] = [];

  ngOnInit() {
    if (!this.auth.isCheckMate()) return;

    this.membreService.getMembres().subscribe({
      next: data => this.membres = data,
      error: err => console.error('Erreur chargement membres', err)
    });
  }

  deleteMembre(id: number) {
    if (!confirm('Confirmer la suppression de ce membre ?')) return;

    this.membreService.deleteMembre(id).subscribe({
      next: () => {
        this.membres = this.membres.filter(m => m.id !== id);
        alert('Membre supprimé');
      },
      error: err => console.error('Erreur suppression', err)
    });
  }
}
