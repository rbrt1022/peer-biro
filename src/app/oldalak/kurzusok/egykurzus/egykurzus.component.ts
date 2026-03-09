import { Component, Input, inject, Output, EventEmitter } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { Kurzus } from '../../../kozos/adatszerkezetek/data';
import { TarolosService } from '../../../kozos/service/tarolos/tarolos.service';
import { Router } from '@angular/router';
import { MatIcon } from '@angular/material/icon';
import { DataService } from '../../../kozos/service/data/data.service';
import { MatSnackBar } from '@angular/material/snack-bar';

@Component({
  selector: 'app-egykurzus',
  imports: [MatCardModule, MatButtonModule, MatIcon],
  templateUrl: './egykurzus.component.html',
  styleUrl: './egykurzus.component.scss',
  standalone: true,
})
export class EgykurzusComponent {
  private _snackBar = inject(MatSnackBar);
  constructor(
    protected tser: TarolosService,
    private rou: Router,
    protected dser: DataService,
  ) {}

  @Input() kurzus!: Kurzus;
  @Output() localKT = new EventEmitter<string>();
  @Input() fhjog!: 'admin' | 'oktato' | 'hallgato' | 'torolt';

  kurzusra(kurzuskod: string) {
    /*this.tser.kurzuskod = kurzuskod;
    this.tser.kurzusnev = this.kurzus.nev;
    this.tser.aktualisKurzus = this.kurzus;*/
    this.tser.setAktualisKurzus(this.kurzus);
    console.log(kurzuskod);
    this.rou.navigateByUrl('/feladatok');
  }

  torolje(id: string) {
    if (confirm('Biztos?')) {
      this.dser.kurzusTorles(id).then(() => {
        this.localKT.emit(id);
        this._snackBar.open('Kurzus sikeresen törölve.', 'Rendben');
      });
    } else {
      console.log('Mégsem');
    }
  }

  szerkessze() {
    this.tser.setAktualisKurzus(this.kurzus);
    this.rou.navigateByUrl('/kurzusszerkesztes');
  }
}
