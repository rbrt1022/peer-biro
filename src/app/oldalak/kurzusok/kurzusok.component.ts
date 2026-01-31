import {ChangeDetectionStrategy, Component, signal} from '@angular/core';
import {MatExpansionModule} from '@angular/material/expansion';
import { EgykurzusComponent } from './egykurzus/egykurzus.component';
import { Auth, User, user } from "@angular/fire/auth";
import { authState } from '@angular/fire/auth';
import { AuthService } from '../../kozos/service/auth/auth.service';
import { DataService } from '../../kozos/service/data/data.service';
import { Felhasznalo } from '../../kozos/adatszerkezetek/data';
import { Kurzus } from '../../kozos/adatszerkezetek/data';
import { TarolosService } from '../../kozos/service/tarolos/tarolos.service';
import { MatIcon } from '@angular/material/icon';
import { Router } from '@angular/router';
import { MatButtonModule } from '@angular/material/button';
import { firstValueFrom, take } from 'rxjs';


@Component({
  selector: 'app-kurzusok',
  imports: [
    MatExpansionModule,
    EgykurzusComponent,
    MatIcon,
    MatButtonModule
],
  templateUrl: './kurzusok.component.html',
  styleUrl: './kurzusok.component.scss',
  standalone: true
})
export class KurzusokComponent {
  //fhjog!: "admin" | "oktato" | "hallgato" | "torolt"
  ezFelhasznalo: Felhasznalo | undefined = {
    azonosito: "",
    neptunkod: "",
    szerep: "hallgato"
  }
  //fhnev: string | undefined
  kurzusok: Kurzus[] = []


  constructor(private auth: Auth, private as: AuthService, private ds: DataService, private tser: TarolosService, private rou: Router) {}

  async ngOnInit(){
    //Felhasználó és szerep/jogkör lekérése
    //this.fhnev = this.as.fhnevlekeres()
    await this.ds.lekerFelhasznalo(this.as.fhnevlekeres()+"").then(() => {
      this.tser.felhasznalo$
              .pipe(take(1)) // "Vegyél ki egy értéket, aztán zárd le a csapot"
              .subscribe(adat => this.ezFelhasznalo = adat);
    });
    /*if (this.fhnev != undefined) {
      this.fhjog = await this.ds.lekerFelhasznaloSzerep(this.fhnev);
    }
    /*if(this.fhjog == 'torolt'){
      this.rou.navigate(["/bipbup"])
    }
    this.tser.szerep = this.fhjog*/
    

    console.log(this.ezFelhasznalo);
    
    
    //Kurzusok lekérése
    if (this.ezFelhasznalo?.azonosito != undefined) {
      this.kurzusok = await this.ds.lekerKurzusok(this.ezFelhasznalo.azonosito, this.ezFelhasznalo.szerep);
    }
  }

  localtorol(kkod: string){
    for (let index = 0; index < this.kurzusok.length; index++) {
      if (this.kurzusok[index].kurzuskod == kkod) {
        delete this.kurzusok[index];
        break;
      }
    }
  }

  ujkurzusra(){
    this.rou.navigate(["/ujkurzus"])
  }

  ossznevsorra(){
    this.rou.navigate(["/ossznevsor"])
  }

  async fht(){
    const fh = await firstValueFrom(this.as.kiVagyTe())
    if (fh) {
      this.as.fhtorol(fh)
      .then(() => {
        localStorage.setItem('bejelentkezve', 'false');
        window.location.href = "/bejelentkezes";
      })
      .catch((error) => {
        this.as.kijelentkez()
      });
    }
    
  }
}
