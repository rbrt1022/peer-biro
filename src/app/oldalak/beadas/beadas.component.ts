import { Component, inject, computed, Signal } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { DataService } from '../../kozos/service/data/data.service';
import {
  FormBuilder,
  Validators,
  FormsModule,
  ReactiveFormsModule,
} from '@angular/forms';
import {
  Beadas,
  Felhasznalo,
  Feladat,
  Kurzus,
} from '../../kozos/adatszerkezetek/data';
import { TarolosService } from '../../kozos/service/tarolos/tarolos.service';
import { take, map } from 'rxjs/operators';
import { Router } from '@angular/router';
import { DestroyRef } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { interval } from 'rxjs';
import { toSignal } from '@angular/core/rxjs-interop';
import { MatSnackBar } from '@angular/material/snack-bar';
import { ToltokepernyoComponent } from '../../kozos/toltokepernyo/toltokepernyo.component';

@Component({
  selector: 'app-beadas',
  standalone: true,
  imports: [
    MatButtonModule,
    MatCardModule,
    MatFormFieldModule,
    MatInputModule,
    FormsModule,
    ReactiveFormsModule,
    ToltokepernyoComponent,
  ],
  templateUrl: './beadas.component.html',
  styleUrl: './beadas.component.scss',
})
export class BeadasComponent {
  toltesfolymatban = false;
  private _snackBar = inject(MatSnackBar);
  constructor(
    private ds: DataService,
    private tser: TarolosService,
    private rou: Router,
  ) {}
  private _formBuilder = inject(FormBuilder);

  ezFelhasznalo: Felhasznalo | undefined;
  ezFeladat: Feladat | undefined;
  ezKurzus: Kurzus | undefined;

  dref: DestroyRef = inject(DestroyRef);
  readonly most = toSignal(
    interval(1000).pipe(
      map(() => new Date()),
      takeUntilDestroyed(this.dref),
    ),
    {
      initialValue: new Date(),
    },
  );

  beadasHataridoLejart: Signal<boolean> = computed(() => {
    if (this.ezFeladat?.beadashi! < this.most()) {
      return true;
    }
    return false;
  });
  kesedelmesBeadasHataridoLejart: Signal<boolean> = computed(() => {
    if (this.ezFeladat?.utolagosbeadashi! < this.most()) {
      return true;
    }
    return false;
  });

  ngOnInit() {
    this.tser.felhasznalo$
      .pipe(take(1))
      .subscribe((adat) => (this.ezFelhasznalo = adat));
    this.tser.aktualisFeladat$
      .pipe(take(1))
      .subscribe((adat) => (this.ezFeladat = adat));
    this.tser.aktualisKurzus$
      .pipe(take(1))
      .subscribe((adat) => (this.ezKurzus = adat));
  }

  beadashelye = this._formBuilder.group({
    ghl: ['', Validators.required],
  });

  ezBeadas: Partial<Beadas> = {
    beadoazonosito: '',
    beadottcucc: '',
    beadasdatuma: new Date(),
    feladat: '',
    ertekelnikell: 0,
    ertekelt: 0,
    ertekeltek: 0,
  };

  beadasletrehozasa() {
    this.toltesfolymatban = true;
    this.ezBeadas.beadottcucc = this.beadashelye.value.ghl + '';
    this.ezBeadas.beadoazonosito = this.ezFelhasznalo?.azonosito + '';
    this.ezBeadas.feladat = this.ezFeladat?.gid + '';
    this.ezBeadas.beadasdatuma = new Date();
    if (this.ezFeladat?.beadashi! < this.ezBeadas.beadasdatuma) {
      this.ezBeadas.ertekelnikell = this.ezFeladat?.kesvebeadvaertekelni!;
    } else {
      this.ezBeadas.ertekelnikell = this.ezFeladat?.ertekelnikell!;
    }
    if (this.ezBeadas.beadottcucc === '') {
      this._snackBar.open(
        'Csak egy tanács: üresen nem adunk be feladatot!',
        'Értettem',
      );
      this.toltesfolymatban = false;
      return;
    }
    this.ds.ujBeadas(this.ezBeadas).then(() => {
      this._snackBar.open('Sikeres feladatbeadás!', 'Értettem');
      this.rou.navigateByUrl('/attekinto');
    });
  }
}
