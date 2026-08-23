import { Component, inject, OnInit } from '@angular/core';
import { MatExpansionModule } from '@angular/material/expansion';
import { EgykurzusComponent } from './egykurzus/egykurzus.component';
import { AuthService } from '../../kozos/service/auth/auth.service';
import { DataService } from '../../kozos/service/data/data.service';
import { IpbFelhasznalo, IpbKurzus } from '../../kozos/adatszerkezetek/data';
import { TarolosService } from '../../kozos/service/tarolos/tarolos.service';
import { MatIcon } from '@angular/material/icon';
import { Router } from '@angular/router';
import { MatButtonModule } from '@angular/material/button';
import { firstValueFrom } from 'rxjs';
import { ToltokepernyoComponent } from '../../kozos/toltokepernyo/toltokepernyo.component';
import { User } from 'firebase/auth';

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
export class KurzusokComponent implements OnInit {
  protected ezFelhasznalo: IpbFelhasznalo | undefined = {
    azonosito: '',
    neptunkod: '',
    szerep: 'hallgato',
  };
  protected kurzusok: IpbKurzus[] = [];
  protected toltesfolymatban = true;

  private readonly _authService = inject(AuthService);
  private readonly _dataService = inject(DataService);
  private readonly _tarolosService = inject(TarolosService);
  private readonly _router = inject(Router);

  async ngOnInit(): Promise<void> {
    await this._dataService.lekerFelhasznalo(
      this._authService.fhnevlekeres() + '',
    );
    this.ezFelhasznalo = await firstValueFrom(
      this._tarolosService.felhasznalo$,
    );

    if (this.ezFelhasznalo?.azonosito != undefined) {
      this.kurzusok = await this._dataService.lekerKurzusok(
        this.ezFelhasznalo.azonosito,
        this.ezFelhasznalo.szerep,
      );
    }
    this.toltesfolymatban = false;
  }

  protected localtorol(kkod: string): void {
    this.toltesfolymatban = true;

    const torlendoIndex: number = this.kurzusok.findIndex(
      (kurzus) => kurzus.kurzuskod === kkod,
    );

    if (torlendoIndex !== -1) {
      this.kurzusok.splice(torlendoIndex, 1);
    }

    this.toltesfolymatban = false;
  }

  protected ujkurzusra(): void {
    this.toltesfolymatban = true;
    this._router.navigate(['/ujkurzus'], { replaceUrl: true });
  }

  protected ossznevsorra(): void {
    this.toltesfolymatban = true;
    this._router.navigate(['/ossznevsor']);
  }

  public async fht(): Promise<void> {
    const fh: User | null = await firstValueFrom(this._authService.kiVagyTe());
    if (fh) {
      this._authService
        .fhtorol(fh)
        .then(() => {
          localStorage.setItem('bejelentkezve', 'false');
          window.location.href = '/bejelentkezes';
        })
        .catch(() => {
          this._authService.kijelentkez();
        });
    }
  }
}
