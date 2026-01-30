import { Component } from '@angular/core';
import { UjfeladatComponent } from '../ujfeladat/ujfeladat.component';
import { TarolosService } from '../../kozos/service/tarolos/tarolos.service';
import { take } from 'rxjs';
import { Feladat } from '../../kozos/adatszerkezetek/data';

@Component({
  selector: 'app-feladatszerkesztes',
  imports: [UjfeladatComponent],
  templateUrl: './feladatszerkesztes.component.html',
  styleUrl: './feladatszerkesztes.component.scss'
})
export class FeladatszerkesztesComponent {
  constructor(private tser: TarolosService){}

  ezFeladat: Feladat | undefined;
  szerkmod: boolean = true;

  ngOnInit(){
    this.tser.aktualisFeladat$.pipe(take(1)).subscribe(adat => this.ezFeladat = adat);
    console.log("Szerkod beadashi:"+this.ezFeladat?.beadashi);
    console.log("Szerkod utobeadashi:"+this.ezFeladat?.utolagosbeadashi);
    console.log("Szerkod ertekeleshi:"+this.ezFeladat?.ertekeleshi);
  }
}