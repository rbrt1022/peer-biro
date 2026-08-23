import { Component, Input, inject, Output, EventEmitter } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { IpbKurzus } from '../../../kozos/adatszerkezetek/data';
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
  private readonly _snackBar: MatSnackBar = inject(MatSnackBar);
  private readonly _dataService: DataService = inject(DataService);
  private readonly _tarolosService: TarolosService = inject(TarolosService);
  private readonly _router: Router = inject(Router);

  @Input() public kurzus!: IpbKurzus;
  @Output() protected localKT = new EventEmitter<string>();
  @Input() public fhjog!: 'admin' | 'oktato' | 'hallgato' | 'torolt';

  protected kurzusra(): void {
    this._tarolosService.setAktualisKurzus(this.kurzus);
    this._router.navigateByUrl('/feladatok');
  }

  protected torolje(id: string): void {
    if (confirm('Biztos?')) {
      this._dataService.kurzusTorles(id).then(() => {
        this.localKT.emit(id);
        this._snackBar.open('Kurzus sikeresen törölve.', 'Rendben');
      });
    }
  }

  protected szerkessze(): void {
    this._tarolosService.setAktualisKurzus(this.kurzus);
    this._router.navigateByUrl('/kurzusszerkesztes');
  }
}
