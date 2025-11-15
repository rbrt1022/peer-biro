import { Component } from '@angular/core';
import { MatFormField, MatLabel } from '@angular/material/select';
import { MatInput } from '@angular/material/input';

@Component({
  selector: 'app-ujszempont',
  imports: [
    MatFormField,
    MatLabel,
    MatInput
  ],
  templateUrl: './ujszempont.component.html',
  styleUrl: './ujszempont.component.scss'
})
export class UjszempontComponent {

}
