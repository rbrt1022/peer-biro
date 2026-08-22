import { Component, inject, OnInit } from '@angular/core';
import { EgyfeladatComponent } from './egyfeladat/egyfeladat.component';
import { TarolosService } from '../../kozos/service/tarolos/tarolos.service';
import { DataService } from '../../kozos/service/data/data.service';
import { RouterLink } from '@angular/router';
import {
  IpbFeladat,
  IpbFelhasznalo,
  IpbKurzus,
} from '../../kozos/adatszerkezetek/data';
import { MatIcon } from '@angular/material/icon';
import { firstValueFrom } from 'rxjs';
import { ToltokepernyoComponent } from '../../kozos/toltokepernyo/toltokepernyo.component';

@Component({
  selector: 'app-feladatok',
  imports: [EgyfeladatComponent, MatIcon, ToltokepernyoComponent, RouterLink],
  templateUrl: './feladatok.component.html',
  styleUrl: './feladatok.component.scss',
})
export class FeladatokComponent implements OnInit {
  protected feladatok: IpbFeladat[] = [];
  protected ezKurzus!: IpbKurzus | undefined;
  protected ezFelhasznalo: IpbFelhasznalo | undefined = {
    azonosito: '',
    neptunkod: '',
    szerep: 'hallgato',
  };
  protected toltesfolymatban = true;
  private readonly _tarolosService = inject(TarolosService);
  private readonly _dataService = inject(DataService);

  async ngOnInit(): Promise<void> {
    this.ezKurzus = await firstValueFrom(this._tarolosService.aktualisKurzus$);
    this.ezFelhasznalo = await firstValueFrom(
      this._tarolosService.felhasznalo$,
    );

    this.feladatok = await this._dataService.lekerFeladatok(
      this.ezKurzus?.kurzuskod + '',
      this.ezFelhasznalo?.szerep === 'hallgato',
    );
    this.toltesfolymatban = false;
  }

  protected localtorol(kkod: string): void {
    for (let index: number = 0; index < this.feladatok.length; index++) {
      if (this.feladatok[index].gid === kkod) {
        delete this.feladatok[index];
        break;
      }
    }
  }
}
