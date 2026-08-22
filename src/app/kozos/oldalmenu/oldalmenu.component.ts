import { Component, Input, inject } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { MatListModule } from '@angular/material/list';
import { MatIcon } from '@angular/material/icon';
import { CommonModule } from '@angular/common';
import { MatSidenav } from '@angular/material/sidenav';
import { AuthService } from '../service/auth/auth.service';

@Component({
  selector: 'app-oldalmenu',
  imports: [RouterLink, RouterLinkActive, MatListModule, MatIcon, CommonModule],
  templateUrl: './oldalmenu.component.html',
  styleUrl: './oldalmenu.component.scss',
})
export class OldalmenuComponent {
  @Input() public sidenav!: MatSidenav;
  private _authService: AuthService = inject(AuthService);

  protected closeMenu(): void {
    if (this.sidenav) {
      this.sidenav.close();
    }
  }

  protected kijelentkezzel(): void {
    this._authService.kijelentkez().then(() => {
      localStorage.setItem('bejelentkezve', 'false');
      localStorage.removeItem('fhn');
    });
  }
}
