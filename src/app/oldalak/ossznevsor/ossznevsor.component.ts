import { Component, EventEmitter, OnInit, inject } from '@angular/core';
import { MatTabsModule } from '@angular/material/tabs';
import { MatList, MatListItem, MatDivider } from '@angular/material/list';
import { DataService } from '../../kozos/service/data/data.service';
import { IpbFelhasznalo } from '../../kozos/adatszerkezetek/data';
import { MatIcon } from '@angular/material/icon';
import { MatSnackBar } from '@angular/material/snack-bar';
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
export class OssznevsorComponent implements OnInit {
  private readonly _dataService: DataService = inject(DataService);
  private readonly _snackBar: MatSnackBar = inject(MatSnackBar);
  public localFT = new EventEmitter<string>();

  protected oktatok: IpbFelhasznalo[] = [];
  protected hallgatok: IpbFelhasznalo[] = [];
  protected toltesfolymatban: boolean = true;

  async ngOnInit(): Promise<void> {
    this.oktatok = await this._dataService.oktatokLekerese();
    this.hallgatok = await this._dataService.hallgatokLekerese();
    this.toltesfolymatban = false;
  }

  protected async torolje(
    azonosito?: string,
    szerep?: 'hallgato' | 'oktato',
  ): Promise<void> {
    if (
      !azonosito ||
      !confirm(`Biztosan törölni szeretnéd ${azonosito} felhasználót?`)
    ) {
      return;
    }

    await this._dataService.felhasznaloTorles(azonosito);

    if (szerep === 'oktato') {
      const index: number = this.oktatok.findIndex(
        (fh) => fh.azonosito === azonosito,
      );
      if (index !== -1) this.oktatok.splice(index, 1);
    } else if (szerep === 'hallgato') {
      const index: number = this.hallgatok.findIndex(
        (fh) => fh.azonosito === azonosito,
      );
      if (index !== -1) this.hallgatok.splice(index, 1);
    }

    this._snackBar.open('Felhasználó sikeresen törölve.', 'Rendben');
  }
}
