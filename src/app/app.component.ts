import { Component } from '@angular/core';
import { Router, RouterOutlet } from '@angular/router';
import { OldalmenuComponent } from './kozos/oldalmenu/oldalmenu.component';
import { MatSidenav, MatSidenavModule } from '@angular/material/sidenav';
import { MatToolbarModule } from '@angular/material/toolbar';
import { MatButtonModule } from '@angular/material/button'
import { MatIconModule } from '@angular/material/icon'
import { RouterLink } from '@angular/router';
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
    OldalmenuComponent
  ],
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss'
})

export class AppComponent {
  title = 'peerbíró';
  bejelentkezve = false;

  constructor(private au: AuthService, private rou: Router){}

  ngOnInit(){
    //console.log(this.au.kiVagyTe());
    this.bevanejelentkezve();
  }

  csukjadBe(sidenav: MatSidenav){
    sidenav.toggle();
  }

  kijelentkezzel(){
    this.au.kijelentkez().then(ez => {
      localStorage.setItem('bejelentkezve', 'false');
      //localStorage.removeItem('fhn')
    })
  }

  bevanejelentkezve(): void {
    this.bejelentkezve = localStorage.getItem('bejelentkezve') === 'true';
  }
}
