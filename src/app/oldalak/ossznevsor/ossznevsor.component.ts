import { Component } from '@angular/core';
import { MatTabsModule } from '@angular/material/tabs';
import { MatList, MatListItem, MatDivider } from '@angular/material/list';
import { DataService } from '../../kozos/service/data/data.service';
import { Felhasznalo } from '../../kozos/adatszerkezetek/data';
import { MatIcon } from '@angular/material/icon';
import { Router } from '@angular/router';
import { MatSnackBar } from '@angular/material/snack-bar';
import { EventEmitter } from '@angular/core';
import { inject } from '@angular/core';
import { ToltokepernyoComponent } from '../../kozos/toltokepernyo/toltokepernyo.component';

@Component({
  selector: 'app-ossznevsor',
  imports: [
    MatTabsModule,
    MatList,
    MatListItem,
    MatDivider,
    MatIcon,
    ToltokepernyoComponent,
  ],
  templateUrl: './ossznevsor.component.html',
  styleUrl: './ossznevsor.component.scss',
})
export class OssznevsorComponent {
  constructor(
    private dser: DataService,
    private rou: Router,
  ) {}
  private _snackBar = inject(MatSnackBar);
  localFT = new EventEmitter<string>();

  protected oktatok: Felhasznalo[] = [];
  protected hallgatok: Felhasznalo[] = [];
  protected toltesfolymatban: boolean = true;

  async ngOnInit() {
    this.oktatok = await this.dser.oktatokLekerese();
    this.hallgatok = await this.dser.hallgatokLekerese();
    this.toltesfolymatban = false;
  }

  torolje(azonosito?: string, szerep?: 'hallgato' | 'oktato') {
    if (confirm('Biztosan törölni szeretnéd ' + azonosito + ' felhasználót?')) {
      if (azonosito) {
        this.dser.felhasznaloTorles(azonosito).then(() => {
          if (szerep == 'oktato') {
            delete this.oktatok.find((fh) => fh.azonosito === azonosito)
              ?.azonosito;
          } else if (szerep == 'hallgato') {
            delete this.hallgatok.find((fh) => fh.azonosito === azonosito)
              ?.azonosito;
          }
          this._snackBar.open('Felhasználó sikeresen törölve.', 'Rendben');
        });
      }
    }
  }
}
