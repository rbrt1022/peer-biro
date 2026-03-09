import { Component, inject, ViewChild, ElementRef } from '@angular/core';
import {
  Feladat,
  Szempont,
  Felhasznalo,
} from '../../kozos/adatszerkezetek/data';
import { TarolosService } from '../../kozos/service/tarolos/tarolos.service';
import { DataService } from '../../kozos/service/data/data.service';
import { Router } from '@angular/router';
import { MatCard, MatCardHeader, MatCardContent } from '@angular/material/card';
import { MatExpansionModule } from '@angular/material/expansion';
import { MatInputModule } from '@angular/material/input';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatButtonModule } from '@angular/material/button';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';
import { MatIcon } from '@angular/material/icon';
import { take } from 'rxjs';

@Component({
  selector: 'app-szempontok',
  imports: [
    MatCard,
    MatCardHeader,
    MatCardContent,
    MatExpansionModule,
    MatFormFieldModule,
    MatInputModule,
    MatButtonModule,
    ReactiveFormsModule,
    MatSnackBarModule,
    MatIcon,
  ],
  templateUrl: './szempontok.component.html',
  styleUrl: './szempontok.component.scss',
})
export class SzempontokComponent {
  ezFeladat: Feladat | undefined;
  ezFeladatUj: Feladat | undefined;
  ezFelhasznalo: Felhasznalo | undefined;
  szempontok: Szempont[] | undefined;

  szerkmod: boolean = false;
  aktualIdx: number = 0;

  @ViewChild('idenavigalok') idenavigalok!: ElementRef;

  constructor(
    private tser: TarolosService,
    private ds: DataService,
    private rou: Router,
    private snackBar: MatSnackBar,
  ) {}

  ngOnInit() {
    this.tser.aktualisFeladat$
      .pipe(take(1))
      .subscribe((adat) => (this.ezFeladat = adat));
    this.tser.aktualisFeladat$
      .pipe(take(1))
      .subscribe((adat) => (this.ezFeladatUj = adat));
    this.tser.felhasznalo$
      .pipe(take(1))
      .subscribe((adat) => (this.ezFelhasznalo = adat));
    this.szempontok = this.ezFeladat?.szempontok;
  }

  private _fb = inject(FormBuilder);
  ujSzempontForm = this._fb.group({
    szNev: ['', Validators.required],
    szMaxPont: ['', Validators.required],
    szReszPont: ['', Validators.required],
    szInfo: ['', Validators.required],
  });

  szempontFelvetel() {
    const egySzempont: Szempont = {
      cim: '',
      maxpont: 0,
      reszpont: 0,
      info: '',
    };
    egySzempont.cim = this.ujSzempontForm.value.szNev + '';
    egySzempont.maxpont = parseFloat(this.ujSzempontForm.value.szMaxPont + '');
    egySzempont.reszpont = parseFloat(
      this.ujSzempontForm.value.szReszPont + '',
    );
    egySzempont.info = this.ujSzempontForm.value.szInfo + '';

    this.szempontok!.push(egySzempont!);
    this.szempontok?.forEach((e) => {
      console.log(e.cim);
    });
    this.snackBar.open('Szempont felvéve', 'Zsííííír!');
    this.ujSzempontForm.reset();
  }

  szempontMentese() {
    this.ezFeladatUj!.szempontok = this.szempontok!;

    this.ds.feladatModositas(this.ezFeladat!, this.ezFeladatUj!).then(() => {
      this.rou.navigateByUrl('/attekinto');
    });
  }

  szempontTorles(index: number) {
    this.szempontok!.splice(index, 1);
  }

  szempontSzerkesztes(index: number) {
    //this.szempontMentese("szerkesztes");
    console.log(index);

    this.szerkmod = true;
    console.log(this.szerkmod);

    this.aktualIdx = index;
    this.ujSzempontForm.setValue({
      szNev: this.szempontok![index].cim,
      szMaxPont: this.szempontok![index].maxpont + '',
      szReszPont: this.szempontok![index].reszpont + '',
      szInfo: this.szempontok![index].info,
    });
    this.idenavigalok.nativeElement.scrollIntoView({
      behavior: 'smooth',
      block: 'start',
    });
  }

  szempontModositasa(index: number) {
    this.szerkmod = false;
    this.szempontok![index].cim = this.ujSzempontForm.value.szNev + '';
    this.szempontok![index].maxpont = parseFloat(
      this.ujSzempontForm.value.szMaxPont + '',
    );
    this.szempontok![index].reszpont = parseFloat(
      this.ujSzempontForm.value.szReszPont + '',
    );
    this.szempontok![index].info = this.ujSzempontForm.value.szInfo!;
    this.snackBar.open('Szempont módosítva', 'Zsííííír!');
    this.ujSzempontForm.reset();
  }

  megsemSzerkeszt() {
    this.szerkmod = false;
    this.ujSzempontForm.reset();
  }
}
