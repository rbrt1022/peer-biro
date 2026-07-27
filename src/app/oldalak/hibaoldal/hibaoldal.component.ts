import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { MatButtonModule } from '@angular/material/button';

@Component({
  selector: 'app-hibaoldal',
  imports: [MatButtonModule],
  templateUrl: './hibaoldal.component.html',
})
export class HibaoldalComponent {
  constructor(private rou: Router) {}

  kurzusokra() {
    this.rou.navigate(['/kurzusok'], { replaceUrl: true });
  }
}
