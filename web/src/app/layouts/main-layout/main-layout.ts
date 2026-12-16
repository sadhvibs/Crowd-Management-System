import { Component } from '@angular/core';
import { RouterOutlet, RouterLink, RouterLinkActive, Router } from '@angular/router';
import { AuthService } from '../../core/services/auth-service';

@Component({
  imports: [RouterOutlet,
    RouterLink,
    RouterLinkActive
  ],
  selector: 'app-main-layout',
  standalone: true,
  styleUrl: './main-layout.scss',
  templateUrl: './main-layout.html',
})
export class MainLayout {

  constructor(private authService: AuthService, private router: Router) { }

  logout(): void {
    this.authService.logout();
    this.router.navigate(['/login'], {
      replaceUrl: true
    }); 
  }
}
