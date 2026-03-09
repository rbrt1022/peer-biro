import { Component } from '@angular/core';
import { EgyfeladatComponent } from './egyfeladat/egyfeladat.component';
import { TarolosService } from '../../kozos/service/tarolos/tarolos.service';
import { DataService } from '../../kozos/service/data/data.service';
import { Router } from '@angular/router';
import { Feladat, Felhasznalo } from '../../kozos/adatszerkezetek/data';
//import { MatCard, MatCardHeader, MatCardTitle } from '@angular/material/card';
import { MatIcon } from '@angular/material/icon';
import { Kurzus } from '../../kozos/adatszerkezetek/data';
import { take } from 'rxjs';

@Component({
  selector: 'app-feladatok',
  imports: [
    EgyfeladatComponent,
    /*MatCard,
    MatCardHeader,
    MatCardTitle,*/
    MatIcon,
  ],
  templateUrl: './feladatok.component.html',
  styleUrl: './feladatok.component.scss',
})
export class FeladatokComponent {
  feladatok: Feladat[] = [];
  //szerep = ""
  /*kurzusnev = "";
  kurzuskod = "";*/
  ezKurzus!: Kurzus | undefined;
  ezFelhasznalo: Felhasznalo | undefined = {
    azonosito: '',
    neptunkod: '',
    szerep: 'hallgato',
  };

  constructor(
    private tser: TarolosService,
    private rou: Router,
    private ds: DataService,
  ) {}

  async ngOnInit() {
    /*console.log(this.tser.kurzuskod);
    if (this.tser.kurzuskod === undefined) {
      this.rou.navigate(['/kurzusok']);
    }
    else{
      this.feladatok = await this.ds.lekerFeladatok(this.tser.kurzuskod)
    }
    
    this.kurzuskod = this.tser.kurzuskod + "";
    this.kurzusnev = this.tser.kurzusnev + "";*/
    //this.szerep = this.tser.szerep + "" //Stringre kényszerítés
    this.tser.aktualisKurzus$
      .pipe(take(1)) // "Vegyél ki egy értéket, aztán zárd le a csapot"
      .subscribe((adat) => (this.ezKurzus = adat));
    this.tser.felhasznalo$
      .pipe(take(1)) // "Vegyél ki egy értéket, aztán zárd le a csapot"
      .subscribe((adat) => (this.ezFelhasznalo = adat));

    //this.ezKurzus = await firstValueFrom(this.tser.aktualisKurzus$);
    console.log(this.ezKurzus?.kurzuskod);

    this.feladatok = await this.ds.lekerFeladatok(
      this.ezKurzus?.kurzuskod + '',
      this.ezFelhasznalo?.szerep === 'hallgato',
    );

    for (let index = 0; index < this.feladatok.length; index++) {
      console.log(
        'Feladat beadási határidejei: ' + this.feladatok[index].beadashi,
      );
      console.log(
        'Feladat késve beadás hi:' + this.feladatok[index].utolagosbeadashi,
      );
      console.log('Feladat értékelés hi:' + this.feladatok[index].ertekeleshi);
      console.log('--------');
    }
  }

  ujfeladatot() {
    this.rou.navigate(['/ujfeladat']);
  }

  nevsor() {
    this.rou.navigate(['/nevsor']);
  }

  localtorol(kkod: string) {
    for (let index = 0; index < this.feladatok.length; index++) {
      if (this.feladatok[index].gid == kkod) {
        delete this.feladatok[index];
        break;
      }
    }
  }
}
