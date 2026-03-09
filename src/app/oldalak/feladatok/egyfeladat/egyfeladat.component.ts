import { Component, Input, Output, EventEmitter, inject } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { Feladat, Felhasznalo } from '../../../kozos/adatszerkezetek/data';
import { DatePipe } from '@angular/common';
import { TarolosService } from '../../../kozos/service/tarolos/tarolos.service';
import { MatIcon } from '@angular/material/icon';
import { DataService } from '../../../kozos/service/data/data.service';
import { Router } from '@angular/router';
import { MatSnackBar } from '@angular/material/snack-bar';
import { take } from 'rxjs';

@Component({
  selector: 'app-egyfeladat',
  imports: [MatCardModule, MatButtonModule, DatePipe, MatIcon],
  templateUrl: './egyfeladat.component.html',
  styleUrl: './egyfeladat.component.scss',
})
export class EgyfeladatComponent {
  private _snackBar = inject(MatSnackBar);
  @Input() feladat!: Feladat;
  @Output() localKT = new EventEmitter<string>();
  @Input() fhjog!: 'admin' | 'oktato' | 'hallgato' | 'torolt';
  ezFelhasznalo: Felhasznalo | undefined;

  jelenlegiDatum: Date = new Date();
  pontosanVagyKesve = '';

  constructor(
    protected dser: DataService,
    protected tser: TarolosService,
    private rou: Router,
  ) {}

  ngOnInit() {
    console.log(this.feladat.beadashi);
    console.log('Típusa:' + typeof this.feladat.beadashi);
    this.feladat.beadashi = new Date(
      (this.feladat.beadashi as any).seconds * 1000,
    );
    this.feladat.utolagosbeadashi = new Date(
      (this.feladat.utolagosbeadashi as any).seconds * 1000,
    );
    this.feladat.ertekeleshi = new Date(
      (this.feladat.ertekeleshi as any).seconds * 1000,
    );
    this.tser.felhasznalo$
      .pipe(take(1))
      .subscribe((adat) => (this.ezFelhasznalo = adat));
  }

  torolje(id: string) {
    if (confirm('Biztos?')) {
      this.dser.feladatTorles(id).then(() => {
        this.localKT.emit(id);
        this._snackBar.open('Feladat sikeresen törölve.', 'Rendben');
      });
    } else {
      console.log('Mégsem');
    }
  }

  szerkessze() {
    this.tser.setAktualisFeladat(this.feladat);
    this.rou.navigateByUrl('/feladatszerkesztes');
  }

  feladatra(feladatgid: string) {
    this.tser.setAktualisFeladat(this.feladat);
    if (this.fhjog == 'hallgato') {
      this.dser
        .lekerHallgatoBeadastEgyFeladathoz(
          this.feladat.gid,
          this.ezFelhasznalo!.azonosito!,
        )
        .then((beadas) => {
          if (beadas[0] != undefined) {
            this.rou.navigateByUrl('/attekinto');
          } else {
            this.rou.navigateByUrl('/beadas');
          }
        });
    } else {
      this.rou.navigateByUrl('/attekinto');
    }
  }
}
