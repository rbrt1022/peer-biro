import { Component, computed, DestroyRef, inject, Signal } from '@angular/core';
import {
  ErtekeltBeadas,
  Felhasznalo,
  Kurzus,
} from '../../kozos/adatszerkezetek/data';
import { Feladat } from '../../kozos/adatszerkezetek/data';
import { Beadas } from '../../kozos/adatszerkezetek/data';
import { TarolosService } from '../../kozos/service/tarolos/tarolos.service';
import { DataService } from '../../kozos/service/data/data.service';
import { Router } from '@angular/router';
import { MatExpansionModule } from '@angular/material/expansion';
import { MatPaginatorModule } from '@angular/material/paginator';
import { MatButtonModule } from '@angular/material/button';
import { MatCheckboxModule } from '@angular/material/checkbox';
import { FormControl, ReactiveFormsModule } from '@angular/forms';
import { ChangeDetectionStrategy } from '@angular/core';
import { MatIcon } from '@angular/material/icon';
import { MatCardModule } from '@angular/material/card';
import { interval, map, take } from 'rxjs';
import { takeUntilDestroyed, toSignal } from '@angular/core/rxjs-interop';
import { MatInputModule } from '@angular/material/input';
import {
  MatDialog,
  MatDialogActions,
  MatDialogClose,
  MatDialogContent,
  MatDialogRef,
} from '@angular/material/dialog';
import { ToltokepernyoComponent } from '../../kozos/toltokepernyo/toltokepernyo.component';
import { MatSnackBar } from '@angular/material/snack-bar';

@Component({
  selector: 'app-attekinto',
  imports: [
    MatExpansionModule,
    MatPaginatorModule,
    MatButtonModule,
    MatCheckboxModule,
    ReactiveFormsModule,
    MatIcon,
    MatCardModule,
    MatInputModule,
    ToltokepernyoComponent,
  ],
  templateUrl: './attekinto.component.html',
  styleUrl: './attekinto.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class AttekintoComponent {
  readonly dialog = inject(MatDialog);
  ezKurzus: Kurzus | undefined;
  ezFeladat: Feladat | undefined;
  ezFelhasznalo: Felhasznalo | undefined;
  beadasok: Beadas[] = [];
  megjelenitettbeadasok: Beadas[] = [];
  beadasazoldalon: number = 5;
  sajatBeadas: Beadas | undefined;
  fhLathato = new FormControl(false);
  beadottcucc = new FormControl('');
  dref: DestroyRef = inject(DestroyRef);
  private _snackBar = inject(MatSnackBar);
  readonly most = toSignal(
    interval(1000).pipe(
      map(() => new Date()),
      takeUntilDestroyed(this.dref),
    ),
    {
      initialValue: new Date(),
    },
  );
  osszpont = 0;

  ertekeltBeadasok: ErtekeltBeadas[] = [];
  ertekeltBeadas: ErtekeltBeadas | null = null;

  beadasHataridoLejart: Signal<boolean> = computed(() => {
    if (this.ezFeladat?.beadashi! < this.most()) {
      return true;
    }
    return false;
  });

  //Valamiért akad a töltés ha igazra teszem
  toltesfolymatban = false;
  private readonly tser = inject(TarolosService);
  private readonly rou = inject(Router);
  private readonly dser = inject(DataService);

  ngOnInit() {
    this.tser.aktualisKurzus$
      .pipe(take(1))
      .subscribe((adat) => (this.ezKurzus = adat));
    this.tser.aktualisFeladat$.pipe(take(1)).subscribe((adat) => {
      this.ezFeladat = adat;
      for (let i = 0; i < this.ezFeladat!.szempontok.length; i++) {
        this.osszpont += this.ezFeladat!.szempontok[i].maxpont;
      }
    });
    this.tser.felhasznalo$
      .pipe(take(1))
      .subscribe((adat) => (this.ezFelhasznalo = adat));

    console.log('Feladatazonosító: ' + this.ezFeladat?.gid);

    this.dser.lekerBeadasokEgyFeladathoz(this.ezFeladat!.gid).then((adat) => {
      this.beadasok = adat;
      console.log('Beadások az áttekintőnél:', this.beadasok);
      this.beadasok.forEach((beadas) => {
        console.log('Egy beadás:', beadas.gid);
      });
      this.megjelenitettbeadasok = this.beadasok.slice(0, this.beadasazoldalon);
    });

    this.dser
      .lekerHallgatoBeadastEgyFeladathoz(
        this.ezFeladat!.gid,
        this.ezFelhasznalo!.azonosito!,
      )
      .then((adat) => {
        this.sajatBeadas = adat[0];
        this.beadottcucc.setValue(this.sajatBeadas?.beadottcucc!);
        this.toltesfolymatban = false;
      });

    if (this.ezFelhasznalo?.szerep !== 'hallgato') {
      this.dser
        .lekerErtekelesekBeadasokhoz(this.ezFeladat!.gid)
        .then((adat) => {
          this.ertekeltBeadasok = adat;
          console.log('Értékelt beadások:', this.ertekeltBeadasok);
        });
    } else {
      console.log('Hallgató.');

      this.dser
        .lekerErtekelesEgyBeadashoz(
          this.ezFeladat!.gid,
          this.ezFelhasznalo!.azonosito!,
        )
        .then((adat) => {
          console.log(adat);
          this.ertekeltBeadas = adat;
        });
    }

    this.fhLathato.setValue(this.ezFeladat?.lathato!);
  }

  oldalvaltozas(event: any) {
    const indexkezdo = event.pageIndex * event.pageSize;
    this.megjelenitettbeadasok = this.beadasok.slice(
      indexkezdo,
      indexkezdo + event.pageSize,
    );
  }

  fLathatosagModositas() {
    if (confirm('Biztosan változtatni szeretnél a láthatóságon?')) {
      this.ezFeladat!.lathato = this.fhLathato.value!;
      this.dser.feladatLathatosagModositas(this.ezFeladat!).then(() => {
        this._snackBar.open('Feladat láthatósága módosítva!', 'Tökéletes');
      });
    } else {
      this.fhLathato.setValue(this.ezFeladat?.lathato!);
    }
  }

  ertekelesre() {
    if (
      confirm(
        'Csak akkor kezdd el az értékelést, ha be is tudod fejezni! Sikerülni fog?',
      )
    ) {
      this.rou.navigate(['/ertekeles'], { replaceUrl: true });
    }
  }

  szempontokSzerkesztesre() {
    this.rou.navigate(['/szempontszerkesztes']);
  }

  beadottCuccModositasa() {
    const dialogRef = this.dialog.open(BeadasSzerkesztesDialog, {
      data: { beadottcucc: this.sajatBeadas!.beadottcucc },
    });

    dialogRef.afterClosed().subscribe((result) => {
      if (result !== undefined && result !== this.sajatBeadas?.beadottcucc) {
        this.sajatBeadas!.beadottcucc = result;
        this.dser.beadasModositas(this.sajatBeadas!).then(() => {
          this.beadottcucc.setValue(this.sajatBeadas?.beadottcucc!);
          this._snackBar.open(
            'Sikeres módosítás birodalmi tudóspalánta!',
            'Tökéletes',
          );
        });
      }
    });
  }

  torolje(ki: string, mit: string, gid: string) {
    if (confirm('A hallgatóknak az segítség most, hogy értékelést törölsz?')) {
      this.dser.ertekelesTorles(ki, mit, gid, this.ezFeladat?.gid!).then(() => {
        this._snackBar.open('Értékelés törölve!', 'Tökéletes');
        for (let i = 0; i < this.ertekeltBeadasok.length; i++) {
          for (
            let j = 0;
            j < this.ertekeltBeadasok[i].ertekelesek.length;
            j++
          ) {
            if (this.ertekeltBeadasok[i].ertekelesek[j]) {
              delete this.ertekeltBeadasok[i].ertekelesek[j];
            }
          }
          if (false) {
            console.log('töröltem');

            delete this.ertekeltBeadasok[i];
            break;
          }
        }
      });
    }
  }
}

@Component({
  selector: 'beadas-szerkesztes-dialog',
  templateUrl: './beadas-szerkesztes-dialog.html',
  styleUrl: './beadas-szerkesztes-dialog.scss',
  imports: [
    MatInputModule,
    MatButtonModule,
    MatDialogContent,
    MatDialogActions,
    MatDialogClose,
    ReactiveFormsModule,
  ],
})
export class BeadasSzerkesztesDialog {
  readonly dialogRef = inject(MatDialogRef<BeadasSzerkesztesDialog>);
  beadottcucc = new FormControl('');

  ngOnInit() {
    this.beadottcucc.setValue(
      this.dialogRef.componentInstance.data.beadottcucc,
    );
  }

  onNoClick(): void {
    this.dialogRef.close();
  }
}
