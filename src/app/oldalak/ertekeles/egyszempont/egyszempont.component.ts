import { Component } from '@angular/core';
import { MatInput } from '@angular/material/input';
import { MatCard,MatCardContent } from '@angular/material/card';

@Component({
  selector: 'app-egyszempont',
  imports: [
    MatInput,
    MatCard,
    MatCardContent
  ],
  templateUrl: './egyszempont.component.html',
  styleUrl: './egyszempont.component.scss'
})
export class EgyszempontComponent {

}
