import { Component, OnInit, inject } from '@angular/core';
import { RouterLink, RouterOutlet } from '@angular/router';
import { OldalmenuComponent } from './kozos/oldalmenu/oldalmenu.component';
import { MatSidenav, MatSidenavModule } from '@angular/material/sidenav';
import { MatToolbarModule } from '@angular/material/toolbar';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { CommonModule } from '@angular/common';
import { AuthService } from './kozos/service/auth/auth.service';

@Component({
  selector: 'app-root',
  imports: [
    RouterOutlet,
    MatSidenav,
    MatIconModule,
    MatButtonModule,
    MatToolbarModule,
    MatSidenavModule,
    RouterLink,
    CommonModule,
    OldalmenuComponent,
  ],
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss',
})
export class AppComponent implements OnInit {
  protected bejelentkezve = false;
  private authService = inject(AuthService);

  ngOnInit(): void {
    this.bevanejelentkezve();
  }

  public csukjadBe(sidenav: MatSidenav): void {
    sidenav.toggle();
  }

  public kijelentkezzel(): void {
    this.authService.kijelentkez().then(() => {
      localStorage.setItem('bejelentkezve', 'false');
    });
  }

  public bevanejelentkezve(): void {
    this.bejelentkezve = localStorage.getItem('bejelentkezve') === 'true';
  }
}
