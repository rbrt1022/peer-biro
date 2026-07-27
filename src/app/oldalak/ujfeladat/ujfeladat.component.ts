import { Component } from '@angular/core';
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
import { inject } from '@angular/core';
import { Feladat } from '../../kozos/adatszerkezetek/data';
import { DataService } from '../../kozos/service/data/data.service';
import { TarolosService } from '../../kozos/service/tarolos/tarolos.service';
import { Router } from '@angular/router';
import { take } from 'rxjs';
import { Kurzus } from '../../kozos/adatszerkezetek/data';
import { Input } from '@angular/core';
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
export class UjfeladatComponent {
  constructor(
    private ds: DataService,
    private tser: TarolosService,
    private rou: Router,
  ) {}

  toltesfolymatban: boolean = true;

  //kurzusnev = ""
  ezKurzus!: Kurzus | undefined;
  private _snackBar = inject(MatSnackBar);
  //ido = inject(IdoPipe);

  @Input() szerkmod: boolean = false;
  @Input() ezFeladat: Feladat | undefined = {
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

  normalizeDate(dateString: string | null | undefined): Date {
    if (!dateString) {
      return new Date();
    }
    const [datePart, timePart] = dateString.split('T');
    const [year, month, day] = datePart.split('-').map(Number);
    const [hour, minute] = timePart.split(':').map(Number);
    return new Date(year, month - 1, day, hour, minute);
  }

  hiba = '';

  legyenIdo(datum: Date): string {
    console.log('LEGYENIDO dátum típusa: ' + typeof datum);
    console.log('LEGYENIDO: ' + datum);

    try {
      let ev = datum.getFullYear();
      let ho = (datum.getMonth() + 1).toString().padStart(2, '0');
      let nap = datum.getDate().toString().padStart(2, '0');
      let ora = datum.getHours().toString().padStart(2, '0');
      let perc = datum.getMinutes().toString().padStart(2, '0');
      let szoveg = `${ev}-${ho}-${nap}T${ora}:${perc}`;
      return szoveg;
    } catch (error) {
      return '';
    }
  }

  ngOnInit() {
    console.log('Feladat: ', this.ezFeladat);
    if (this.szerkmod && this.ezFeladat) {
      console.log('Így van lekérve: ' + this.ezFeladat.beadashi);
      console.log('Így van lekérve: ' + this.ezFeladat.utolagosbeadashi);
      console.log('Így van lekérve: ' + this.ezFeladat.ertekeleshi);
      let utolagosbeadashido = this.legyenIdo(this.ezFeladat.utolagosbeadashi);
      let beadashido = this.legyenIdo(this.ezFeladat.beadashi);

      let ertekelesido = this.legyenIdo(this.ezFeladat.ertekeleshi);
      console.log('Beadási dátum: ' + beadashido);
      console.log('Utólagos beadási dátum: ' + utolagosbeadashido);

      this.firstFormGroup.patchValue({
        feladatneve: this.ezFeladat.nev,
        beadashi: beadashido,
        utolagosbeadashi: utolagosbeadashido,
        ertekeleshi: ertekelesido,
        ertekeleseksz: this.ezFeladat.ertekelnikell + '',
        ertekelesekszke: this.ezFeladat.kesvebeadvaertekelni + '',
      });
    }
    this.tser.aktualisKurzus$.pipe(take(1)).subscribe((adat) => {
      this.ezKurzus = adat;
      this.toltesfolymatban = false;
    });
  }

  private _formBuilder = inject(FormBuilder);

  firstFormGroup = this._formBuilder.group({
    feladatneve: ['', Validators.required],
    beadashi: ['', Validators.required],
    utolagosbeadashi: ['', Validators.required],
    ertekeleshi: ['', Validators.required],
    ertekeleseksz: ['', Validators.required],
    ertekelesekszke: ['', Validators.required],
  });

  szempontok: number[] = [0];

  szphadas() {
    this.szempontok.push(this.szempontok.length);
  }

  feladatletrehozasa() {
    this.toltesfolymatban = true;
    const most = new Date();
    console.log('Dátum: ' + this.firstFormGroup.value.beadashi);
    console.log(
      'Utólagos beadási dátum: ' + this.firstFormGroup.value.utolagosbeadashi,
    );
    console.log('Értékelési dátum: ' + this.firstFormGroup.value.ertekeleshi);

    this.ezFeladat!.nev = this.firstFormGroup.value.feladatneve + '';
    if (!this.firstFormGroup.valid) {
      this._snackBar.open('Te temus vagy, te hazug! Akad üres mező!', 'Hihi!');
      this.toltesfolymatban = false;
      return;
    }
    this.ezFeladat!.beadashi = this.normalizeDate(
      this.firstFormGroup.value.beadashi,
    );
    this.ezFeladat!.utolagosbeadashi = this.normalizeDate(
      this.firstFormGroup.value.utolagosbeadashi,
    );
    this.ezFeladat!.ertekeleshi = this.normalizeDate(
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
    console.log('Feladat bhi: ' + this.ezFeladat!.beadashi);
    console.log('Feladat kbhi: ' + this.ezFeladat!.utolagosbeadashi);
    console.log('Feladat ehi: ' + this.ezFeladat!.ertekeleshi);

    try {
      this.ds.ujFeladat(this.ezFeladat).then(() => {
        this._snackBar.open(
          'A hallgatók kínzására alkalmas eszköz létrehozva!',
          'Niiiiice!',
        );
        this.rou.navigate(['/feladatok'], { replaceUrl: true });
      });
    } catch (error) {
      this.hiba = error + '';
    }
  }

  feladatUjAdatokkal: Feladat = {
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

  feladatmodositasa() {
    this.toltesfolymatban = true;
    const most = new Date();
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
      this.ds
        .feladatModositas(this.ezFeladat!, this.feladatUjAdatokkal)
        .then(() => {
          this._snackBar.open(
            'A hallgatók kínzására alkalmas eszköz módosítva!',
            'Niiiiice!',
          );
          this.rou.navigate(['/feladatok'], { replaceUrl: true });
        });
    } catch (error) {
      this.toltesfolymatban = false;
      this.hiba = error + '';
    }
  }
}
