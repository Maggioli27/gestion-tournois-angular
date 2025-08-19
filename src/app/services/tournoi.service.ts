import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';


export interface Tournoi {
nombreJoueursInscrits: any;
  id: number;
  nom: string;
  lieu?: string;
  MinJoueurs: number;
  MaxJoueurs: number;
  categories: string[];
  eloMin?: number;
  eloMax?: number;
  statut: string;
  dateFinInscription: string;
  NumRonde: number;
  uniquementFemmes: boolean;
}

@Injectable({
  providedIn: 'root'
})
export class TournoiService {
  private apiUrl = 'https://localhost:7141/api/Tournoi'; // URL de l'API

  constructor(private http: HttpClient) { }

  getTournois(): Observable<Tournoi[]> {
    return this.http.get<Tournoi[]>(this.apiUrl);
  }

  getTournoiById(id: number): Observable<Tournoi> {
    return this.http.get<Tournoi>(`${this.apiUrl}/${id}`);
  }

  inscrireAuTournoi(tournoiId: number) {
    return this.http.post(`https://localhost:7141/api/inscriptions/${tournoiId}`, {});
  }

  deleteTournoi(id: number): Observable<any> {
    return this.http.delete(`https://localhost:7141/api/Tournoi/${id}`);
  }

  desinscrireDuTournoi(tournoiId: number) {
    return this.http.delete(`https://localhost:7141/api/inscriptions/${tournoiId}`, {});
  }

}
