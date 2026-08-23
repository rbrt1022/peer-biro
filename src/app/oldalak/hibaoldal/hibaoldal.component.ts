import { Component, inject } from '@angular/core';
import { Router } from '@angular/router';
import { MatButtonModule } from '@angular/material/button';

@Component({
  selector: 'app-hibaoldal',
  imports: [MatButtonModule],
  templateUrl: './hibaoldal.component.html',
})
export class HibaoldalComponent {
  private readonly _router: Router = inject(Router);

  protected kurzusokra(): void {
    this._router.navigate(['/kurzusok'], { replaceUrl: true });
  }
}
