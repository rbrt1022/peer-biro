import { Component, inject } from '@angular/core';
import { MatExpansionModule } from '@angular/material/expansion';
import { EgykurzusComponent } from './egykurzus/egykurzus.component';
import { AuthService } from '../../kozos/service/auth/auth.service';
import { DataService } from '../../kozos/service/data/data.service';
import { Felhasznalo } from '../../kozos/adatszerkezetek/data';
import { Kurzus } from '../../kozos/adatszerkezetek/data';
import { TarolosService } from '../../kozos/service/tarolos/tarolos.service';
import { MatIcon } from '@angular/material/icon';
import { Router } from '@angular/router';
import { MatButtonModule } from '@angular/material/button';
import { firstValueFrom, take } from 'rxjs';
import { ToltokepernyoComponent } from '../../kozos/toltokepernyo/toltokepernyo.component';

@Component({
  selector: 'app-kurzusok',
  imports: [
    MatExpansionModule,
    EgykurzusComponent,
    MatIcon,
    MatButtonModule,
    ToltokepernyoComponent,
  ],
  templateUrl: './kurzusok.component.html',
  styleUrl: './kurzusok.component.scss',
  standalone: true,
})
export class KurzusokComponent {
  ezFelhasznalo: Felhasznalo | undefined = {
    azonosito: '',
    neptunkod: '',
    szerep: 'hallgato',
  };
  kurzusok: Kurzus[] = [];
  toltesfolymatban = true;

  private readonly as = inject(AuthService);
  private readonly ds = inject(DataService);
  private readonly tser = inject(TarolosService);
  private readonly rou = inject(Router);

  async ngOnInit() {
    //Felhasználó és szerep/jogkör lekérése
    await this.ds.lekerFelhasznalo(this.as.fhnevlekeres() + '').then(() => {
      this.tser.felhasznalo$
        .pipe(take(1)) // "Vegyél ki egy értéket, aztán zárd le a csapot"
        .subscribe((adat) => (this.ezFelhasznalo = adat));
    });

    console.log(this.ezFelhasznalo);

    //Kurzusok lekérése
    if (this.ezFelhasznalo?.azonosito != undefined) {
      this.kurzusok = await this.ds.lekerKurzusok(
        this.ezFelhasznalo.azonosito,
        this.ezFelhasznalo.szerep,
      );
    }
    this.toltesfolymatban = false;
  }

  localtorol(kkod: string) {
    this.toltesfolymatban = true;
    for (let index = 0; index < this.kurzusok.length; index++) {
      if (this.kurzusok[index].kurzuskod == kkod) {
        delete this.kurzusok[index];
        break;
      }
    }
    this.toltesfolymatban = false;
  }

  ujkurzusra() {
    this.toltesfolymatban = true;
    (this.rou.navigate(['/ujkurzus']), { replaceUrl: true });
  }

  ossznevsorra() {
    this.toltesfolymatban = true;
    this.rou.navigate(['/ossznevsor']);
  }

  async fht() {
    const fh = await firstValueFrom(this.as.kiVagyTe());
    if (fh) {
      this.as
        .fhtorol(fh)
        .then(() => {
          localStorage.setItem('bejelentkezve', 'false');
          window.location.href = '/bejelentkezes';
        })
        .catch((error) => {
          this.as.kijelentkez();
        });
    }
  }
}
