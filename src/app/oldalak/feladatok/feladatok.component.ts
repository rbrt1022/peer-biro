import { Component } from '@angular/core';
import { EgyfeladatComponent } from "./egyfeladat/egyfeladat.component";
import { TarolosService } from '../../kozos/service/tarolos/tarolos.service';
import { DataService } from '../../kozos/service/data/data.service';
import { Router } from '@angular/router';
import { Feladat } from '../../kozos/adatszerkezetek/data';
import { MatCard, MatCardHeader, MatCardTitle } from '@angular/material/card';
import { MatIcon } from '@angular/material/icon';


@Component({
  selector: 'app-feladatok',
  imports: [
    EgyfeladatComponent,
    /*MatCard,
    MatCardHeader,
    MatCardTitle,*/
    MatIcon
  ],
  templateUrl: './feladatok.component.html',
  styleUrl: './feladatok.component.scss'
})
export class FeladatokComponent {
  feladatok: Feladat[] = []
  szerep = ""
  kurzusnev = "";
  kurzuskod = "";

  constructor(
    private tser: TarolosService, 
    private rou: Router,
    private ds: DataService
  ){}

  async ngOnInit(){
    console.log(this.tser.kurzuskod);
    if (this.tser.kurzuskod === undefined) {
      this.rou.navigate(['/kurzusok']);
    }
    else{
      this.feladatok = await this.ds.lekerFeladatok(this.tser.kurzuskod)
    }
    this.szerep = this.tser.szerep + "" //Stringre kényszerítés
    this.kurzuskod = this.tser.kurzuskod + "";
    this.kurzusnev = this.tser.kurzusnev + "";
  }

  ujfeladatot(){
    this.rou.navigate(['/ujfeladat']);
  }

  nevsor(){
    this.rou.navigate(['/nevsor']);
  }

  localtorol(kkod: string){
    for (let index = 0; index < this.feladatok.length; index++) {
      if (this.feladatok[index].gid == kkod) {
        delete this.feladatok[index];
        break;
      }
      
    }
  }
}
