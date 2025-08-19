// src/app/services/membre.service.ts
import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';

export interface Membre {
  id: number;
  pseudo: string;
  email: string;
  motDePasse:string;
  role: string;
  genre: string;
  dateAnniversaire: string;
  elo: number;
}

@Injectable({ providedIn: 'root' })
export class MembreService {
  private baseUrl = 'https://localhost:7141/api/Membre'; // ✅ adapte à ton API

  constructor(private http: HttpClient) {}

  getMembres() {
    return this.http.get<Membre[]>(`${this.baseUrl}`);
  }

  deleteMembre(id: number) {
    return this.http.delete(`${this.baseUrl}/${id}`);
  }
  updateMembre(id: number, updatedMembre: Partial<Membre>) {
    return this.http.put(`${this.baseUrl}/${id}`, updatedMembre);
  }
  changePassword(id: number, oldPass: string, newPass: string) {
    return this.http.post(`${this.baseUrl}/${id}/changepassword`, { oldPass, newPass });
  }

}

