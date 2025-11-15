import { Component, Input } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { MatListModule } from '@angular/material/list'
import { MatIcon } from '@angular/material/icon';
import { CommonModule } from '@angular/common';
import { MatSidenav } from '@angular/material/sidenav';
import { AuthService } from '../service/auth/auth.service';

@Component({
  selector: 'app-oldalmenu',
  imports: [
    RouterLink,
    RouterLinkActive, 
    MatListModule,
    MatIcon,
    CommonModule
  ],
  templateUrl: './oldalmenu.component.html',
  styleUrl: './oldalmenu.component.scss'
})
export class OldalmenuComponent {
  @Input() sidenav!: MatSidenav;
  constructor(private au: AuthService){}
  
  closeMenu() {
    if (this.sidenav) {
      this.sidenav.close();
    }
  }

  kijelentkezzel(){
    this.au.kijelentkez().then(ez => {
      localStorage.setItem('bejelentkezve', 'false');
      localStorage.removeItem('fhn')
    })
  }
}
