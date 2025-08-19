import { Component, inject } from '@angular/core';
import { Router } from '@angular/router';
import { RouterOutlet } from '@angular/router';
import { AuthService } from '../../services/auth-service.service'; 

@Component({
  selector: 'app-main-layout',
  imports: [ RouterOutlet ], 
  templateUrl: './main-layout.component.html',
  styleUrls: ['./main-layout.component.css']
})
export class MainLayoutComponent {
  router = inject(Router);  
  auth = inject(AuthService);

  isCheckMate(): boolean {
    return this.auth.isCheckMate();
  }

  isLoggedIn(): boolean {
    return this.auth.isLoggedIn();  
  }

  logout() {
    localStorage.removeItem('token');
    alert('Vous avez été déconnecté.');
    this.router.navigate(['/login']);
  }

  navigateTo(url: string) {
    this.router.navigate([url]);
  }
}

