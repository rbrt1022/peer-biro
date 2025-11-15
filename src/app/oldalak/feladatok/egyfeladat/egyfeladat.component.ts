import {Component} from '@angular/core';
import {MatButtonModule} from '@angular/material/button';
import {MatCardModule} from '@angular/material/card';
import { Feladat } from '../../../kozos/adatszerkezetek/data';
import { Input } from '@angular/core';
import { DatePipe } from '@angular/common';
import { TarolosService } from '../../../kozos/service/tarolos/tarolos.service';
import { MatIcon } from '@angular/material/icon';
import { DataService } from '../../../kozos/service/data/data.service';

@Component({
  selector: 'app-egyfeladat',
  imports: [MatCardModule, MatButtonModule, DatePipe, MatIcon],
  templateUrl: './egyfeladat.component.html',
  styleUrl: './egyfeladat.component.scss',
})
export class EgyfeladatComponent {
  @Input() feladat!: Feladat;

  constructor(protected dser: DataService, protected tser: TarolosService){}

  ngOnInit(){
    console.log(this.feladat.beadashi);
    console.log("Típusa:"+typeof(this.feladat.beadashi));
    //this.feladat.beadashi = new Date(this.feladat.beadashi.seconds*1000)
    this.feladat.beadashi = new Date((this.feladat.beadashi as any).seconds * 1000);

  }

  torolje(id: string){
    this.dser.feladatTorles(id).then(() =>{
      this.dser.lekerFeladatok(this.tser.aktualisKurzus.kurzuskod)
    })
    
  }
}
