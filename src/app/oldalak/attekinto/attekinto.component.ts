import {
  Component,
  computed,
  DestroyRef,
  inject,
  Signal,
  OnInit,
  ChangeDetectionStrategy,
} from '@angular/core';
import { DecimalPipe } from '@angular/common';
import {
  IpbErtekeltBeadas,
  IpbFelhasznalo,
  IpbKurzus,
  IpbFeladat,
  IpbBeadas,
} from '../../kozos/adatszerkezetek/data';
import { TarolosService } from '../../kozos/service/tarolos/tarolos.service';
import { DataService } from '../../kozos/service/data/data.service';
import { Router } from '@angular/router';
import { MatExpansionModule } from '@angular/material/expansion';
import { MatPaginatorModule, PageEvent } from '@angular/material/paginator';
import { MatButtonModule } from '@angular/material/button';
import { MatCheckboxModule } from '@angular/material/checkbox';
import { FormControl, ReactiveFormsModule } from '@angular/forms';
import { MatIcon } from '@angular/material/icon';
import { MatCardModule } from '@angular/material/card';
import { interval, map, firstValueFrom } from 'rxjs';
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
    DecimalPipe,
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
export class AttekintoComponent implements OnInit {
  private readonly _dialog = inject(MatDialog);
  protected ezKurzus: IpbKurzus | undefined;
  protected ezFeladat: IpbFeladat | undefined;
  protected ezFelhasznalo: IpbFelhasznalo | undefined;
  protected beadasok: IpbBeadas[] = [];
  protected megjelenitettbeadasok: IpbBeadas[] = [];
  protected beadasazoldalon = 5;
  protected sajatBeadas: IpbBeadas | undefined;
  protected fhLathato = new FormControl(false);
  protected beadottcucc = new FormControl('');
  protected dref: DestroyRef = inject(DestroyRef);
  private _snackBar = inject(MatSnackBar);
  protected readonly most = toSignal(
    interval(1000).pipe(
      map(() => new Date()),
      takeUntilDestroyed(this.dref),
    ),
    {
      initialValue: new Date(),
    },
  );
  protected osszpont = 0;

  protected ertekeltBeadasok: IpbErtekeltBeadas[] = [];
  protected ertekeltBeadas: IpbErtekeltBeadas | null = null;

  protected beadasHataridoLejart: Signal<boolean> = computed(() => {
    if (this.ezFeladat && this.ezFeladat.beadashi < this.most()) {
      return true;
    }
    return false;
  });

  //Valamiért akad a töltés ha igazra teszem
  protected toltesfolymatban = false;
  private readonly _tarolosService = inject(TarolosService);
  private readonly _router = inject(Router);
  private readonly _dataService = inject(DataService);

  async ngOnInit(): Promise<void> {
    await this._helyiadatok();
    this._firebaseadatok();
  }

  private async _helyiadatok(): Promise<void> {
    this.ezKurzus = await firstValueFrom(this._tarolosService.aktualisKurzus$);
    this.ezFeladat = await firstValueFrom(
      this._tarolosService.aktualisFeladat$,
    );
    console.log('ezFeladat', this.ezFeladat);
    if (this.ezFeladat && this.ezFeladat.szempontok) {
      for (const szempont of this.ezFeladat.szempontok) {
        this.osszpont += szempont.maxpont;
      }
    }
    this.ezFelhasznalo = await firstValueFrom(
      this._tarolosService.felhasznalo$,
    );
  }

  // eslint-disable-next-line max-lines-per-function
  private _firebaseadatok(): void {
    this._dataService
      .lekerBeadasokEgyFeladathoz(this.ezFeladat!.gid)
      .then((adat) => {
        this.beadasok = adat;
        this.megjelenitettbeadasok = this.beadasok.slice(
          0,
          this.beadasazoldalon,
        );
      });

    this._dataService
      .lekerHallgatoBeadastEgyFeladathoz(
        this.ezFeladat!.gid,
        this.ezFelhasznalo!.azonosito!,
      )
      .then((adat) => {
        this.sajatBeadas = adat[0];
        if (this.sajatBeadas) {
          this.beadottcucc.setValue(this.sajatBeadas.beadottcucc);
        }
      });

    if (this.ezFelhasznalo?.szerep !== 'hallgato') {
      this._dataService
        .lekerErtekelesekBeadasokhoz(this.ezFeladat!.gid)
        .then((adat) => {
          this.ertekeltBeadasok = adat;
        });
    } else {
      this._dataService
        .lekerErtekelesEgyBeadashoz(
          this.ezFeladat!.gid,
          this.ezFelhasznalo!.azonosito!,
        )
        .then((adat) => {
          this.ertekeltBeadas = adat;
        });
    }

    if (this.ezFeladat?.lathato) {
      this.fhLathato.setValue(this.ezFeladat?.lathato);
    }
  }

  protected oldalvaltozas(event: PageEvent): void {
    const indexkezdo: number = event.pageIndex * event.pageSize;
    this.megjelenitettbeadasok = this.beadasok.slice(
      indexkezdo,
      indexkezdo + event.pageSize,
    );
  }

  protected fLathatosagModositas(): void {
    if (confirm('Biztosan változtatni szeretnél a láthatóságon?')) {
      this.ezFeladat!.lathato = this.fhLathato.value!;
      this._dataService.feladatLathatosagModositas(this.ezFeladat!).then(() => {
        this._snackBar.open('Feladat láthatósága módosítva!', 'Tökéletes');
      });
    } else {
      this.fhLathato.setValue(this.ezFeladat!.lathato);
    }
  }

  protected ertekelesre(): void {
    if (
      confirm(
        'Csak akkor kezdd el az értékelést, ha be is tudod fejezni! Sikerülni fog?',
      )
    ) {
      this._router.navigate(['/ertekeles'], { replaceUrl: true });
    }
  }

  protected szempontokSzerkesztesre(): void {
    this._router.navigate(['/szempontszerkesztes']);
  }

  protected async beadottCuccModositasa(): Promise<void> {
    const dialogRef: MatDialogRef<BeadasSzerkesztesDialog> = this._dialog.open(
      BeadasSzerkesztesDialog,
      {
        data: { beadottcucc: this.sajatBeadas!.beadottcucc },
      },
    );

    const result: string | undefined = await firstValueFrom(
      dialogRef.afterClosed(),
    );

    if (result !== undefined && result !== this.sajatBeadas?.beadottcucc) {
      this.sajatBeadas!.beadottcucc = result;

      await this._dataService.beadasModositas(this.sajatBeadas!);

      this.beadottcucc.setValue(this.sajatBeadas!.beadottcucc);
      this._snackBar.open(
        'Sikeres módosítás birodalmi tudóspalánta!',
        'Tökéletes',
      );
    }
  }

  protected torolje(ki: string, mit: string, gid: string): void {
    if (confirm('A hallgatóknak az segítség most, hogy értékelést törölsz?')) {
      this._dataService
        .ertekelesTorles(ki, mit, gid, this.ezFeladat!.gid)
        .then(() => {
          this._snackBar.open('Értékelés törölve!', 'Tökéletes');
          // 1. Végigmegyünk a beadásokon a modern for...of ciklussal (Nincs [i]!)
          for (const beadas of this.ertekeltBeadasok) {
            // 2. A belső tömbön is végigmegyünk. Az .entries() visszaadja az indexet és az értéket is!
            for (const [j, ertekeles] of beadas.ertekelesek.entries()) {
              // Ha létezik az értékelés (truthy érték)
              if (ertekeles) {
                // A tiltott 'delete' helyett undefined-ra állítjuk, így nem lesz lyukas a tömb:
                beadas.ertekelesek.splice(j, 1);

                // Ha azt szeretnéd, hogy az elem TÉNYLEG eltűnjön és a tömb is rövidebb legyen,
                // akkor használd a splice-t a fenti sor helyett:
                // beadas.ertekelesek.splice(j, 1);

                return; // Kilépünk a függvényből
              }
            }
          }
        });
    }
  }
}

@Component({
  selector: 'app-beadas-szerkesztes-dialog',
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
export class BeadasSzerkesztesDialog implements OnInit {
  private readonly dialogRef = inject(MatDialogRef<BeadasSzerkesztesDialog>);
  protected beadottcucc = new FormControl('');

  ngOnInit(): void {
    this.beadottcucc.setValue(
      this.dialogRef.componentInstance.data.beadottcucc,
    );
  }

  protected onNoClick(): void {
    this.dialogRef.close();
  }
}
