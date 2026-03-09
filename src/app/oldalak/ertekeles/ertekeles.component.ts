import { Component } from '@angular/core';
import { FormArray, FormControl, FormsModule } from '@angular/forms';
import {
  Ertekeles,
  ErtekeltSzempont,
  Felhasznalo,
  Szempont,
} from '../../kozos/adatszerkezetek/data';
import { DataService } from '../../kozos/service/data/data.service';
import { MatButton } from '@angular/material/button';
import { Router } from '@angular/router';
import { Feladat } from '../../kozos/adatszerkezetek/data';
import { TarolosService } from '../../kozos/service/tarolos/tarolos.service';
import { MatCard } from '@angular/material/card';
import { ReactiveFormsModule } from '@angular/forms';
import { MatInput, MatLabel, MatFormField } from '@angular/material/input';

@Component({
  selector: 'app-ertekeles',
  imports: [
    FormsModule,
    ReactiveFormsModule,
    MatButton,
    MatCard,
    MatInput,
    MatFormField,
  ],
  templateUrl: './ertekeles.component.html',
  styleUrl: './ertekeles.component.scss',
})
export class ErtekelesComponent {
  constructor(
    private ds: DataService,
    private rou: Router,
    private ts: TarolosService,
  ) {}

  ezFeladat: Feladat | undefined;
  egyErtekeles: Ertekeles = {
    ki: '',
    mit: '',
    szempontok: [],
  };
  ezFelhasznalo: Felhasznalo | undefined;

  pontszamok: FormArray<FormControl<string | null>> = new FormArray<
    FormControl<string | null>
  >([]);

  indoklasok: FormArray<FormControl<string | null>> = new FormArray<
    FormControl<string | null>
  >([]);

  ngOnInit() {
    this.ts.aktualisFeladat$.subscribe((feladat) => {
      this.ezFeladat = feladat;
    });
    this.ezFeladat?.szempontok.forEach((szempont) => {
      this.pontszamok.push(new FormControl('0'));
      this.indoklasok.push(new FormControl(''));
    });
    this.ts.felhasznalo$.subscribe((felhasznalo) => {
      this.ezFelhasznalo = felhasznalo;
    });
  }

  ertekelesletrehozasa() {
    this.egyErtekeles.ki = this.ezFelhasznalo?.azonosito || '';
    this.egyErtekeles.mit = '';
    for (let i = 0; i < this.ezFeladat!.szempontok.length; i++) {
      const szempontb = this.ezFeladat!.szempontok[i].cim;
      const pontszamb = Number(this.pontszamok.at(i).value!);
      const indok = this.indoklasok.at(i).value + '';
      const ujSzempont: ErtekeltSzempont = {
        cim: szempontb,
        pontszam: pontszamb,
        indoklas: indok,
      };
      this.egyErtekeles.szempontok.push(ujSzempont);
    }
    this.ds.ujErtekeles(this.egyErtekeles).then(() => {
      this.rou.navigate(['/attekinto']);
    });
  }
}
