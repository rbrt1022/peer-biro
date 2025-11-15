import {Component, Input} from '@angular/core';
import {MatButtonModule} from '@angular/material/button';
import {MatCardModule} from '@angular/material/card';
import { Kurzus } from '../../../kozos/adatszerkezetek/data';
import { TarolosService } from '../../../kozos/service/tarolos/tarolos.service';
import { Router } from '@angular/router';
import { MatIcon } from '@angular/material/icon';
import { DataService } from '../../../kozos/service/data/data.service';

@Component({
  selector: 'app-egykurzus',
  imports: [MatCardModule, MatButtonModule, MatIcon],
  templateUrl: './egykurzus.component.html',
  styleUrl: './egykurzus.component.scss',
})
export class EgykurzusComponent {

  constructor(protected tser: TarolosService, private rou: Router, protected dser: DataService){}

  @Input() kurzus!: Kurzus;

  kurzusra(kurzuskod: string)
  {
    this.tser.kurzuskod = kurzuskod;
    this.tser.kurzusnev = this.kurzus.nev;
    this.tser.aktualisKurzus = this.kurzus;
    console.log(kurzuskod)
    this.rou.navigateByUrl("/feladatok")
  }

  torolje(id: string){
    alert("Biztos?")
    this.dser.kurzusTorles(id);
  }
}
