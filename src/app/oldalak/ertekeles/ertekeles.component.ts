import { Component, inject } from '@angular/core';
import {
  FormArray,
  FormControl,
  FormsModule,
  Validators,
} from '@angular/forms';
import {
  Beadas,
  Ertekeles,
  ErtekeltSzempont,
  Felhasznalo,
  Feladat,
} from '../../kozos/adatszerkezetek/data';
import { DataService } from '../../kozos/service/data/data.service';
import { MatButton } from '@angular/material/button';
import { Router } from '@angular/router';
import { TarolosService } from '../../kozos/service/tarolos/tarolos.service';
import { MatCard } from '@angular/material/card';
import { ReactiveFormsModule } from '@angular/forms';
import { MatInput, MatLabel, MatFormField } from '@angular/material/input';
import { MatSnackBar } from '@angular/material/snack-bar';
import { ToltokepernyoComponent } from '../../kozos/toltokepernyo/toltokepernyo.component';
import { AbstractControl, ValidationErrors, ValidatorFn } from '@angular/forms';

@Component({
  selector: 'app-ertekeles',
  imports: [
    FormsModule,
    ReactiveFormsModule,
    MatButton,
    MatCard,
    MatInput,
    MatFormField,
    ToltokepernyoComponent,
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

  private _snackBar = inject(MatSnackBar);

  ezFeladat: Feladat | undefined;
  egyErtekeles: Ertekeles = {
    gid: '',
    ki: '',
    mit: '',
    szempontok: [],
    osszpont: 0,
  };
  ezFelhasznalo: Felhasznalo | undefined;
  produktum: string | undefined;
  ertekelesGid: string | undefined;

  pontszamok: FormArray<FormControl<string | null>> = new FormArray<
    FormControl<string | null>
  >([], [Validators.required, Validators.min(0)]);

  indoklasok: FormArray<FormControl<string | null>> = new FormArray<
    FormControl<string | null>
  >([]);

  toltesFolyamatban = true;

  ngOnInit() {
    this.ts.aktualisFeladat$.subscribe((feladat) => {
      this.ezFeladat = feladat;
    });
    this.ezFeladat?.szempontok.forEach(() => {
      this.pontszamok.push(new FormControl('0'));
      this.indoklasok.push(new FormControl(''));
    });
    this.ts.felhasznalo$.subscribe((felhasznalo) => {
      this.ezFelhasznalo = felhasznalo;
    });
    this.kitertekelahallgato();
    for (let i = 0; i < this.pontszamok.length; i++) {
      this.pontszamok
        .at(i)
        .setValidators([
          Validators.max(this.ezFeladat!.szempontok[i].maxpont),
          this.reszpontValidator(this.ezFeladat!.szempontok[i].reszpont),
        ]);
    }
  }

  async kitertekelahallgato() {
    const beadasok: Beadas[] = [];
    await this.ds
      .lekerBeadasokEgyFeladathoz(this.ezFeladat!.gid)
      .then((beadasokEgyFeladathoz) => {
        beadasokEgyFeladathoz.forEach((beadas) => {
          beadasok.push(beadas as Beadas);
        });
      });
    console.log(beadasok);
    const innenvalassz: Beadas[] = [];
    for (let i = 0; i <= this.ezFeladat?.kesvebeadvaertekelni!; i++) {
      for (let j = 0; j < beadasok.length; j++) {
        if (
          beadasok[j].ertekeltek == i &&
          beadasok[j].beadoazonosito != this.ezFelhasznalo?.azonosito
        ) {
          innenvalassz.push(beadasok[j]);
        }
      }
      if (innenvalassz.length > 0) {
        break;
      }
    }
    if (innenvalassz.length == 0) {
      this._snackBar.open('Nincs több értékelhető beadás!', 'Értettem');
      this.rou.navigate(['/attekinto'], { replaceUrl: true });
      return;
    }
    const randomindex = Math.floor(Math.random() * innenvalassz.length);
    this.egyErtekeles.mit = innenvalassz[randomindex].gid;
    this.produktum = innenvalassz[randomindex].beadottcucc;

    //Folyamatban lévő értékelés létehozása
    const ujErtekeles: Ertekeles = {
      gid: '',
      ki: this.ezFelhasznalo?.azonosito!,
      mit: innenvalassz[randomindex].gid,
      szempontok: [
        {
          cim: 'Értékelés folyamatban',
          pontszam: 0,
          indoklas:
            'Ez az értékelés (még) nem végleges. Ha így marad, akkor a másik hallgató nem fejezte be az értékelést.',
        },
      ],
      osszpont: 0,
    };
    this.ertekelesGid = await this.ds.ujErtekeles(ujErtekeles);
    this.toltesFolyamatban = false;
  }

  ertekelesletrehozasa() {
    if (this.pontszamok.invalid) {
      this._snackBar.open('Elég a bűnözésből!', 'Értettem');
      return;
    }
    this.egyErtekeles.ki = this.ezFelhasznalo?.azonosito!;
    this.egyErtekeles.gid = this.ertekelesGid!;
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
      this.egyErtekeles.osszpont += pontszamb;
    }
    this.ds
      .ErtekelesBefejezese(this.egyErtekeles, this.ertekelesGid!)
      .then(() => {
        this.rou.navigate(['/attekinto'], { replaceUrl: true });
        this._snackBar.open('Értékeltél, bajnok!', 'Szupi!');
      });
  }

  reszpontValidator(lepeskoz: number): ValidatorFn {
    return (control: AbstractControl): ValidationErrors | null => {
      return control.value % lepeskoz === 0 ? null : { rosszLepeskoz: true };
    };
  }
}
