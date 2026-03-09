import { Component, inject } from '@angular/core';
import { EgyfeladatComponent } from './egyfeladat/egyfeladat.component';
import { TarolosService } from '../../kozos/service/tarolos/tarolos.service';
import { DataService } from '../../kozos/service/data/data.service';
import { Router } from '@angular/router';
import { Feladat, Felhasznalo } from '../../kozos/adatszerkezetek/data';
//import { MatCard, MatCardHeader, MatCardTitle } from '@angular/material/card';
import { MatIcon } from '@angular/material/icon';
import { Kurzus } from '../../kozos/adatszerkezetek/data';
import { take } from 'rxjs';
import { ToltokepernyoComponent } from '../../kozos/toltokepernyo/toltokepernyo.component';

@Component({
  selector: 'app-feladatok',
  imports: [
    EgyfeladatComponent,
    /*MatCard,
    MatCardHeader,
    MatCardTitle,*/
    MatIcon,
    ToltokepernyoComponent,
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
  toltesfolymatban = true;
  private readonly tser = inject(TarolosService);
  private readonly rou = inject(Router);
  private readonly ds = inject(DataService);

  async ngOnInit() {
    this.tser.aktualisKurzus$
      .pipe(take(1)) // "Vegyél ki egy értéket, aztán zárd le a csapot"
      .subscribe((adat) => (this.ezKurzus = adat));
    this.tser.felhasznalo$
      .pipe(take(1)) // "Vegyél ki egy értéket, aztán zárd le a csapot"
      .subscribe((adat) => (this.ezFelhasznalo = adat));

    console.log(this.ezKurzus?.kurzuskod);

    this.feladatok = await this.ds.lekerFeladatok(
      this.ezKurzus?.kurzuskod + '',
      this.ezFelhasznalo?.szerep === 'hallgato',
    );
    this.toltesfolymatban = false;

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
