import { Component, DestroyRef, Signal } from '@angular/core';
import { Router, RouterOutlet } from '@angular/router';
import { OldalmenuComponent } from './kozos/oldalmenu/oldalmenu.component';
import { MatSidenav, MatSidenavModule } from '@angular/material/sidenav';
import { MatToolbarModule } from '@angular/material/toolbar';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { RouterLink } from '@angular/router';
import { CommonModule } from '@angular/common';
import { AuthService } from './kozos/service/auth/auth.service';
import { TarolosService } from './kozos/service/tarolos/tarolos.service';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { inject } from '@angular/core';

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
export class AppComponent {
  bejelentkezve = false;
  private au = inject(AuthService);
  protected tser = inject(TarolosService);
  dref: DestroyRef = inject(DestroyRef);

  ngOnInit() {
    //console.log(this.au.kiVagyTe());
    this.bevanejelentkezve();
  }

  csukjadBe(sidenav: MatSidenav) {
    sidenav.toggle();
  }

  kijelentkezzel() {
    this.au.kijelentkez().then((ez) => {
      localStorage.setItem('bejelentkezve', 'false');
    });
  }

  bevanejelentkezve(): void {
    this.bejelentkezve = localStorage.getItem('bejelentkezve') === 'true';
  }
}
