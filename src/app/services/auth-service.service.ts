import { Injectable } from '@angular/core';
import { jwtDecode } from 'jwt-decode';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface Membre {
  id: number;
  pseudo: string;
  email: string;
  motDePasse:string;
  genre: string;
  role: string;
  dateAnniversaire: string;
  elo: number;
}

@Injectable({
  providedIn: 'root'
})
export class AuthService {

  private apiUrl = 'https://ton-api.com/api/membres'; 

  constructor(private http: HttpClient) {}

  getToken(): string | null {
    return localStorage.getItem('token');
  }

  getUserRole(): string | null {
    const token = this.getToken();
    if (!token) return null;
    try {
      const decoded: any = jwtDecode(token);
      return decoded['http://schemas.microsoft.com/ws/2008/06/identity/claims/role'] || null;
    } catch {
      return null;
    }
  }

  isCheckMate(): boolean {
    return this.isLoggedIn() && this.getUserRole()?.toLowerCase() === 'checkmate';
  }

  isLoggedIn(): boolean {
    return !!this.getToken();
  }

  getUserId(): number | null {
  const token = this.getToken();
  if (!token) return null;
  try {
    const decoded: any = jwtDecode(token);
    console.log('Token décodé:', decoded);

    // Récupérer l'id sous la bonne clé
    const userIdStr = decoded['http://schemas.xmlsoap.org/ws/2005/05/identity/claims/nameidentifier'];
    return userIdStr ? Number(userIdStr) : null;

  } catch {
    return null;
  }
}

  getProfilMembre(): Observable<Membre> | null {
    const userId = this.getUserId();
    if (!userId) return null;
    return this.http.get<Membre>(`https://localhost:7141/api/Membre/${userId}`);
  }

}
