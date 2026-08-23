import { Component, inject, Input, OnInit } from '@angular/core';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatNativeDateModule } from '@angular/material/core';
import { MatButtonModule } from '@angular/material/button';
import { MatStepperModule } from '@angular/material/stepper';
import {
  FormBuilder,
  Validators,
  FormsModule,
  ReactiveFormsModule,
} from '@angular/forms';
import { DataService } from '../../kozos/service/data/data.service';
import { TarolosService } from '../../kozos/service/tarolos/tarolos.service';
import { Router } from '@angular/router';
import { firstValueFrom } from 'rxjs';
import { IpbKurzus, IpbFeladat } from '../../kozos/adatszerkezetek/data';
import { MatCardModule } from '@angular/material/card';
import { MatSnackBar } from '@angular/material/snack-bar';
import { ToltokepernyoComponent } from '../../kozos/toltokepernyo/toltokepernyo.component';
@Component({
  selector: 'app-ujfeladat',
  imports: [
    MatFormFieldModule,
    MatInputModule,
    MatNativeDateModule,
    MatButtonModule,
    MatStepperModule,
    FormsModule,
    ReactiveFormsModule,
    MatCardModule,
    ToltokepernyoComponent,
  ],
  templateUrl: './ujfeladat.component.html',
  styleUrl: './ujfeladat.component.scss',
})
export class UjfeladatComponent implements OnInit {
  private readonly _tarolosService: TarolosService = inject(TarolosService);
  private readonly _dataService: DataService = inject(DataService);
  private readonly _router: Router = inject(Router);

  protected toltesfolymatban: boolean = true;

  protected ezKurzus!: IpbKurzus | undefined;
  private _snackBar = inject(MatSnackBar);

  @Input() protected szerkmod: boolean = false;
  @Input() protected ezFeladat: IpbFeladat | undefined = {
    gid: '',
    nev: '',
    beadashi: new Date(),
    utolagosbeadashi: new Date(),
    ertekeleshi: new Date(),
    ertekelnikell: 0,
    kesvebeadvaertekelni: 0,
    szempontok: [],
    kurzuskod: '',
    lathato: false,
  };

  private _normalizeDate(dateString: string | null | undefined): Date {
    if (!dateString) {
      return new Date();
    }
    const [datePart, timePart] = dateString.split('T');
    const [year, month, day] = datePart.split('-').map(Number);
    const [hour, minute] = timePart.split(':').map(Number);
    return new Date(year, month - 1, day, hour, minute);
  }

  protected hiba = '';

  private _legyenIdo(datum: Date): string {
    try {
      const ev: number = datum.getFullYear();
      const ho: string = (datum.getMonth() + 1).toString().padStart(2, '0');
      const nap: string = datum.getDate().toString().padStart(2, '0');
      const ora: string = datum.getHours().toString().padStart(2, '0');
      const perc: string = datum.getMinutes().toString().padStart(2, '0');
      const szoveg: string = `${ev}-${ho}-${nap}T${ora}:${perc}`;
      return szoveg;
    } catch (error) {
      return error + '';
    }
  }

  async ngOnInit(): Promise<void> {
    if (this.szerkmod && this.ezFeladat) {
      const utolagosbeadashido: string = this._legyenIdo(
        this.ezFeladat.utolagosbeadashi,
      );
      const beadashido: string = this._legyenIdo(this.ezFeladat.beadashi);

      const ertekelesido: string = this._legyenIdo(this.ezFeladat.ertekeleshi);

      this.firstFormGroup.patchValue({
        feladatneve: this.ezFeladat.nev,
        beadashi: beadashido,
        utolagosbeadashi: utolagosbeadashido,
        ertekeleshi: ertekelesido,
        ertekeleseksz: this.ezFeladat.ertekelnikell + '',
        ertekelesekszke: this.ezFeladat.kesvebeadvaertekelni + '',
      });
    }
    this.ezKurzus = await firstValueFrom(this._tarolosService.aktualisKurzus$);
    this.toltesfolymatban = false;
  }

  private _formBuilder = inject(FormBuilder);

  protected firstFormGroup = this._formBuilder.group({
    feladatneve: ['', Validators.required],
    beadashi: ['', Validators.required],
    utolagosbeadashi: ['', Validators.required],
    ertekeleshi: ['', Validators.required],
    ertekeleseksz: ['', Validators.required],
    ertekelesekszke: ['', Validators.required],
  });

  //TODO: refaktor - létrehozás és szerkesztés legyen egyben
  // eslint-disable-next-line max-lines-per-function
  protected feladatletrehozasa(): void {
    this.toltesfolymatban = true;
    const most: Date = new Date();

    this.ezFeladat!.nev = this.firstFormGroup.value.feladatneve + '';
    if (!this.firstFormGroup.valid) {
      this._snackBar.open('Te temus vagy, te hazug! Akad üres mező!', 'Hihi!');
      this.toltesfolymatban = false;
      return;
    }
    this.ezFeladat!.beadashi = this._normalizeDate(
      this.firstFormGroup.value.beadashi,
    );
    this.ezFeladat!.utolagosbeadashi = this._normalizeDate(
      this.firstFormGroup.value.utolagosbeadashi,
    );
    this.ezFeladat!.ertekeleshi = this._normalizeDate(
      this.firstFormGroup.value.ertekeleshi,
    );
    if (this.ezFeladat!.beadashi > this.ezFeladat!.utolagosbeadashi) {
      this._snackBar.open(
        'Az utólagos beadás nem járhat le hamarabb!',
        'Értettem',
      );
      this.toltesfolymatban = false;
      return;
    } else if (this.ezFeladat!.beadashi < most) {
      this._snackBar.open('Múltban ki fogja beadni a feladatot?', 'Senki');
      this.toltesfolymatban = false;
      return;
    } else if (this.ezFeladat!.ertekeleshi < this.ezFeladat!.beadashi) {
      this._snackBar.open(
        'Még be se adták a feladatot, de már legyen értékelve?',
        'Kegyetlen',
      );
      this.toltesfolymatban = false;
      return;
    }
    this.ezFeladat!.ertekelnikell = Number(
      this.firstFormGroup.value.ertekeleseksz,
    );
    this.ezFeladat!.kesvebeadvaertekelni = Number(
      this.firstFormGroup.value.ertekelesekszke,
    );
    if (this.ezFeladat!.ertekelnikell <= 0) {
      this._snackBar.open(
        'A peer-review lényege az hogy egymást értékeljék a hallgatók.',
        'Igaz',
      );
      this.toltesfolymatban = false;
      return;
    } else if (
      this.ezFeladat!.kesvebeadvaertekelni < this.ezFeladat!.ertekelnikell
    ) {
      this._snackBar.open(
        'Mi rosszat tettek azok, akik időben adták be a feladatot?',
        'Semmit',
      );
      this.toltesfolymatban = false;
      return;
    }
    this.ezFeladat!.kurzuskod = this.ezKurzus!.kurzuskod;
    this.ezFeladat!.lathato = false;

    try {
      this._dataService.ujFeladat(this.ezFeladat).then(() => {
        this._snackBar.open(
          'A hallgatók kínzására alkalmas eszköz létrehozva!',
          'Niiiiice!',
        );
        this._router.navigate(['/feladatok'], { replaceUrl: true });
      });
    } catch (error) {
      this.hiba = error + '';
    }
  }

  protected feladatUjAdatokkal: IpbFeladat = {
    gid: '',
    nev: '',
    beadashi: new Date(),
    utolagosbeadashi: new Date(),
    ertekeleshi: new Date(),
    ertekelnikell: 0,
    kesvebeadvaertekelni: 0,
    szempontok: [],
    kurzuskod: '',
    lathato: false,
  };

  //TODO: refaktor - létrehozás és szerkesztés legyen egyben
  // eslint-disable-next-line max-lines-per-function
  protected feladatmodositasa(): void {
    this.toltesfolymatban = true;
    const most: Date = new Date();
    this.feladatUjAdatokkal.nev = this.firstFormGroup.value.feladatneve + '';
    this.feladatUjAdatokkal.beadashi = new Date(
      this.firstFormGroup.value.beadashi + '',
    );
    this.feladatUjAdatokkal.utolagosbeadashi = new Date(
      this.firstFormGroup.value.utolagosbeadashi + '',
    );
    this.feladatUjAdatokkal.ertekeleshi = new Date(
      this.firstFormGroup.value.ertekeleshi + '',
    );
    if (
      this.feladatUjAdatokkal!.beadashi >
      this.feladatUjAdatokkal!.utolagosbeadashi
    ) {
      this._snackBar.open(
        'Az utólagos beadás nem járhat le hamarabb!',
        'Értettem',
      );
      this.toltesfolymatban = false;
      return;
    } else if (this.feladatUjAdatokkal!.beadashi < most) {
      this._snackBar.open('Múltban ki fogja beadni a feladatot?', 'Senki');
      this.toltesfolymatban = false;
      return;
    } else if (
      this.feladatUjAdatokkal!.ertekeleshi < this.feladatUjAdatokkal!.beadashi
    ) {
      this._snackBar.open(
        'Még be se adták a feladatot, de már legyen értékelve?',
        'Kegyetlen',
      );
      this.toltesfolymatban = false;
      return;
    }
    this.feladatUjAdatokkal.ertekelnikell = Number(
      this.firstFormGroup.value.ertekeleseksz,
    );
    this.feladatUjAdatokkal.kesvebeadvaertekelni = Number(
      this.firstFormGroup.value.ertekelesekszke,
    );
    if (this.ezFeladat!.ertekelnikell <= 0) {
      this._snackBar.open(
        'A peer-review lényege az hogy egymást értékeljék a hallgatók.',
        'Igaz',
      );
      this.toltesfolymatban = false;
      return;
    } else if (
      this.ezFeladat!.kesvebeadvaertekelni < this.ezFeladat!.ertekelnikell
    ) {
      this._snackBar.open(
        'Mi rosszat tettek azok, akik időben adták be a feladatot?',
        'Semmit',
      );
      this.toltesfolymatban = false;
      return;
    }
    this.feladatUjAdatokkal.gid = this.ezFeladat!.gid;
    this.feladatUjAdatokkal.szempontok = this.ezFeladat!.szempontok;
    this.feladatUjAdatokkal.kurzuskod = this.ezFeladat!.kurzuskod;
    this.feladatUjAdatokkal.lathato = this.ezFeladat!.lathato;
    try {
      this._dataService
        .feladatModositas(this.ezFeladat!, this.feladatUjAdatokkal)
        .then(() => {
          this._snackBar.open(
            'A hallgatók kínzására alkalmas eszköz módosítva!',
            'Niiiiice!',
          );
          this._router.navigate(['/feladatok'], { replaceUrl: true });
        });
    } catch (error) {
      this.toltesfolymatban = false;
      this.hiba = error + '';
    }
  }
}
