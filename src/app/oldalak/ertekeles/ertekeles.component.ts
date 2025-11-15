import { Component } from '@angular/core';
import { EgyszempontComponent } from './egyszempont/egyszempont.component';
import { FormsModule } from "@angular/forms";
import { Ertekeles } from '../../kozos/adatszerkezetek/data';
import { DataService } from '../../kozos/service/data/data.service';
import { MatButton } from '@angular/material/button';

@Component({
  selector: 'app-ertekeles',
  imports: [
    EgyszempontComponent,
    FormsModule,
    MatButton
],
  templateUrl: './ertekeles.component.html',
  styleUrl: './ertekeles.component.scss'
})
export class ErtekelesComponent {

  constructor(private ds: DataService){}

  egyErtekeles: Ertekeles = {
    ki: "",
    mit: "",
    szempontok: {}
  }

  ertekelesletrehozasa(){
    this.ds.ujErtekeles(this.egyErtekeles);
  }
}
