import { Component, inject, OnInit } from '@angular/core';
import {
  IpbBeadas,
  IpbErtekeles,
  IpbErtekeltSzempont,
  IpbFelhasznalo,
  IpbFeladat,
} from '../../kozos/adatszerkezetek/data';
import { DataService } from '../../kozos/service/data/data.service';
import { MatButton } from '@angular/material/button';
import { Router } from '@angular/router';
import { TarolosService } from '../../kozos/service/tarolos/tarolos.service';
import { MatCard, MatCardHeader, MatCardContent } from '@angular/material/card';
import { MatInputModule } from '@angular/material/input';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatSnackBar } from '@angular/material/snack-bar';
import { ToltokepernyoComponent } from '../../kozos/toltokepernyo/toltokepernyo.component';
import {
  AbstractControl,
  ValidationErrors,
  ValidatorFn,
  ReactiveFormsModule,
  FormArray,
  FormControl,
  FormsModule,
  Validators,
} from '@angular/forms';
import { firstValueFrom } from 'rxjs';

@Component({
  selector: 'app-ertekeles',
  imports: [
    FormsModule,
    ReactiveFormsModule,
    MatButton,
    MatCard,
    MatCardHeader,
    MatCardContent,
    MatInputModule,
    MatFormFieldModule,
    ToltokepernyoComponent,
  ],
  templateUrl: './ertekeles.component.html',
  styleUrl: './ertekeles.component.scss',
})
export class ErtekelesComponent implements OnInit {
  private readonly _dataService: DataService = inject(DataService);
  private readonly _tarolosService: TarolosService = inject(TarolosService);
  private readonly _router: Router = inject(Router);

  private _snackBar = inject(MatSnackBar);

  protected ezFeladat: IpbFeladat | undefined;
  protected egyErtekeles: IpbErtekeles = {
    gid: '',
    ki: '',
    mit: '',
    szempontok: [],
    osszpont: 0,
  };
  protected ezFelhasznalo: IpbFelhasznalo | undefined;
  protected produktum: string | undefined;
  protected ertekelesGid: string | undefined;

  protected pontszamok: FormArray<FormControl<string | null>> = new FormArray<
    FormControl<string | null>
  >([], [Validators.required, Validators.min(0)]);

  protected indoklasok: FormArray<FormControl<string | null>> = new FormArray<
    FormControl<string | null>
  >([]);

  protected toltesFolyamatban = true;

  async ngOnInit(): Promise<void> {
    this.ezFeladat = await firstValueFrom(
      this._tarolosService.aktualisFeladat$,
    );
    this.ezFeladat?.szempontok.forEach(() => {
      this.pontszamok.push(new FormControl('0'));
      this.indoklasok.push(new FormControl(''));
    });
    this.ezFelhasznalo = await firstValueFrom(
      this._tarolosService.felhasznalo$,
    );
    this._kitertekelahallgato();
    for (let i: number = 0; i < this.pontszamok.length; i++) {
      this.pontszamok
        .at(i)
        .setValidators([
          Validators.required,
          Validators.min(0),
          Validators.max(this.ezFeladat!.szempontok[i].maxpont),
          this.reszpontValidator(this.ezFeladat!.szempontok[i].reszpont),
        ]);
    }
  }

  private async _kitertekelahallgato(): Promise<void> {
    const beadasok: IpbBeadas[] = [];
    await this._dataService
      .lekerBeadasokEgyFeladathoz(this.ezFeladat!.gid)
      .then((beadasokEgyFeladathoz) => {
        beadasokEgyFeladathoz.forEach((beadas) => {
          beadasok.push(beadas as IpbBeadas);
        });
      });
    const innenvalassz: IpbBeadas[] = [];
    for (let i: number = 0; i <= this.ezFeladat!.kesvebeadvaertekelni!; i++) {
      for (const beadas of beadasok) {
        if (
          beadas.ertekeltek === i &&
          beadas.beadoazonosito !== this.ezFelhasznalo?.azonosito
        ) {
          innenvalassz.push(beadas);
        }
      }

      if (innenvalassz.length > 0) {
        break;
      }
    }
    if (innenvalassz.length == 0) {
      this._snackBar.open('Nincs több értékelhető beadás!', 'Értettem');
      this._router.navigate(['/attekinto'], { replaceUrl: true });
      return;
    }
    const randomindex: number = Math.floor(Math.random() * innenvalassz.length);
    this.egyErtekeles.mit = innenvalassz[randomindex].gid;
    this.produktum = innenvalassz[randomindex].beadottcucc;
    this._ertekelesLetrehozasa(
      this.ezFelhasznalo!.azonosito!,
      innenvalassz[randomindex].gid,
    );

    this.toltesFolyamatban = false;
  }

  private async _ertekelesLetrehozasa(
    azonosito: string,
    gid: string,
  ): Promise<void> {
    const ujErtekeles: IpbErtekeles = {
      gid: '',
      ki: azonosito,
      mit: gid,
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
    this.ertekelesGid = await this._dataService.ujErtekeles(
      ujErtekeles,
      this.ezFeladat!.gid,
    );
  }

  protected ertekelesBefejezese(): void {
    this.pontszamok.markAllAsTouched();
    if (this.pontszamok.invalid) {
      return;
    }
    this.egyErtekeles.ki = this.ezFelhasznalo!.azonosito!;
    this.egyErtekeles.gid = this.ertekelesGid!;
    for (let i: number = 0; i < this.ezFeladat!.szempontok.length; i++) {
      const szempontb: string = this.ezFeladat!.szempontok[i].cim;
      const pontszamb: number = Number(this.pontszamok.at(i).value!);
      const indok: string = this.indoklasok.at(i).value + '';
      const ujSzempont: IpbErtekeltSzempont = {
        cim: szempontb,
        pontszam: pontszamb,
        indoklas: indok,
      };
      this.egyErtekeles.szempontok.push(ujSzempont);
      this.egyErtekeles.osszpont += pontszamb;
    }
    this._dataService
      .ErtekelesBefejezese(this.egyErtekeles, this.ertekelesGid!)
      .then(() => {
        this._router.navigate(['/attekinto'], { replaceUrl: true });
        this._snackBar.open('Értékeltél, bajnok!', 'Szupi!');
      });
  }

  protected reszpontValidator(lepeskoz: number): ValidatorFn {
    return (control: AbstractControl): ValidationErrors | null => {
      return control.value % lepeskoz === 0 || control.value === 0
        ? null
        : { rosszLepeskoz: true };
    };
  }
}
