import { Component } from '@angular/core';
import { Felhasznalo, Kurzus } from '../../kozos/adatszerkezetek/data';
import { Feladat } from '../../kozos/adatszerkezetek/data';
import { Beadas } from '../../kozos/adatszerkezetek/data';
import { TarolosService } from '../../kozos/service/tarolos/tarolos.service';
import { DataService } from '../../kozos/service/data/data.service';
import { Router } from '@angular/router';
import { MatExpansionModule } from '@angular/material/expansion';
import {MatPaginatorModule} from '@angular/material/paginator';
import { MatButtonModule } from '@angular/material/button';


@Component({
  selector: 'app-attekinto',
  imports: [
    MatExpansionModule,
    MatPaginatorModule,
    MatButtonModule
],
  templateUrl: './attekinto.component.html',
  styleUrl: './attekinto.component.scss'
})
export class AttekintoComponent {
  ezKurzus: Kurzus | undefined;
  ezFeladat: Feladat | undefined;
  ezFelhasznalo: Felhasznalo | undefined;
  beadasok: Beadas[] = [];
  megjelenitettbeadasok: Beadas[] = [];
  beadasazoldalon: number = 5;
  sajatBeadas: Beadas | undefined;

  constructor(private dser: DataService, private tser: TarolosService, private rou: Router) {

  }

  ngOnInit(){
    this.tser.aktualisKurzus$.pipe().subscribe(adat => this.ezKurzus = adat);
    this.tser.aktualisFeladat$.pipe().subscribe(adat => this.ezFeladat = adat);
    this.tser.felhasznalo$.pipe().subscribe(adat => this.ezFelhasznalo = adat);

    console.log("Feladatazonosító: "+this.ezFeladat?.gid);
    

    this.dser.lekerBeadasokEgyFeladathoz(this.ezFeladat!.gid).then(adat => {
      this.beadasok = adat;
      console.log("Beadások az áttekintőnél:", this.beadasok);
      this.beadasok.forEach(beadas => {
        console.log("Egy beadás:", beadas.gid);
      });
      this.megjelenitettbeadasok = this.beadasok.slice(0, this.beadasazoldalon);
    });

    this.dser.lekerHallgatoBeadastEgyFeladathoz(this.ezFeladat!.gid, this.ezFelhasznalo!.azonosito!).then(adat => {
      this.sajatBeadas = adat[0];
      console.log("Saját beadás az áttekintőnél:", this.sajatBeadas);
    });
  }

  oldalvaltozas(event: any){
    const indexkezdo = event.pageIndex * event.pageSize;
    this.megjelenitettbeadasok = this.beadasok.slice(indexkezdo, indexkezdo + event.pageSize);
  }

  probabeadas(){
    this.rou.navigate(['/beadas']);
  }
}
