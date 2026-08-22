import {
  Component,
  Input,
  Output,
  EventEmitter,
  inject,
  OnInit,
} from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import {
  IpbFeladat,
  IpbFelhasznalo,
} from '../../../kozos/adatszerkezetek/data';
import { DatePipe } from '@angular/common';
import { TarolosService } from '../../../kozos/service/tarolos/tarolos.service';
import { MatIcon } from '@angular/material/icon';
import { DataService } from '../../../kozos/service/data/data.service';
import { Router } from '@angular/router';
import { MatSnackBar } from '@angular/material/snack-bar';
import { firstValueFrom } from 'rxjs';

@Component({
  selector: 'app-egyfeladat',
  imports: [MatCardModule, MatButtonModule, DatePipe, MatIcon],
  templateUrl: './egyfeladat.component.html',
  styleUrl: './egyfeladat.component.scss',
})
export class EgyfeladatComponent implements OnInit {
  private _snackBar = inject(MatSnackBar);
  @Input() public feladat!: IpbFeladat;
  @Output() public localKT = new EventEmitter<string>();
  @Input() public fhjog!: 'admin' | 'oktato' | 'hallgato' | 'torolt';
  protected ezFelhasznalo: IpbFelhasznalo | undefined;

  protected jelenlegiDatum: Date = new Date();
  protected pontosanVagyKesve: string = '';

  private readonly _dataService: DataService = inject(DataService);
  private readonly _tarolosService: TarolosService = inject(TarolosService);
  private readonly _router: Router = inject(Router);

  async ngOnInit(): Promise<void> {
    this.feladat.beadashi = new Date(
      (this.feladat.beadashi as unknown as { seconds: number }).seconds * 1000,
    );
    this.feladat.utolagosbeadashi = new Date(
      (this.feladat.utolagosbeadashi as unknown as { seconds: number })
        .seconds * 1000,
    );
    this.feladat.ertekeleshi = new Date(
      (this.feladat.ertekeleshi as unknown as { seconds: number }).seconds *
        1000,
    );
    this.ezFelhasznalo = await firstValueFrom(
      this._tarolosService.felhasznalo$,
    );
  }

  protected torolje(id: string): void {
    if (confirm('Biztos?')) {
      this._dataService.feladatTorles(id).then(() => {
        this.localKT.emit(id);
        this._snackBar.open('Feladat sikeresen törölve.', 'Rendben');
      });
    }
  }

  protected szerkessze(): void {
    this._tarolosService.setAktualisFeladat(this.feladat);
    this._router.navigateByUrl('/feladatszerkesztes');
  }

  public feladatra(): void {
    this._tarolosService.setAktualisFeladat(this.feladat);
    if (this.fhjog === 'hallgato') {
      this._dataService
        .lekerHallgatoBeadastEgyFeladathoz(
          this.feladat.gid,
          this.ezFelhasznalo!.azonosito!,
        )
        .then((beadas) => {
          if (beadas[0] != undefined) {
            this._router.navigateByUrl('/attekinto');
          } else {
            this._router.navigateByUrl('/beadas');
          }
        });
    } else {
      this._router.navigateByUrl('/attekinto');
    }
  }
}
