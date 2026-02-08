import { Component, inject } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { DataService } from '../../kozos/service/data/data.service';
import { FormBuilder, Validators, FormsModule, ReactiveFormsModule } from '@angular/forms';
import { Beadas, Felhasznalo, Feladat, Kurzus } from '../../kozos/adatszerkezetek/data';
import { TarolosService } from '../../kozos/service/tarolos/tarolos.service';
import { take } from 'rxjs/operators';
import { Router } from '@angular/router';

@Component({
  selector: 'app-beadas',
  standalone: true,
  imports: [
    MatButtonModule,
    MatCardModule,
    MatFormFieldModule,
    MatInputModule,
    FormsModule,
    ReactiveFormsModule
  ],
  templateUrl: './beadas.component.html',
  styleUrl: './beadas.component.scss'
})

export class BeadasComponent {
  constructor(private ds: DataService, private tser: TarolosService, private rou: Router) {}
  private _formBuilder = inject(FormBuilder);

  ezFelhasznalo: Felhasznalo | undefined;
  ezFeladat: Feladat | undefined;
  ezKurzus: Kurzus | undefined;

  ngOnInit(){
    this.tser.felhasznalo$.pipe(take(1)).subscribe(adat => this.ezFelhasznalo = adat);
    this.tser.aktualisFeladat$.pipe(take(1)).subscribe(adat => this.ezFeladat = adat);
    this.tser.aktualisKurzus$.pipe(take(1)).subscribe(adat => this.ezKurzus = adat);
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
    statusz: 'masertekelese'
  };

  beadasletrehozasa() {
    this.ezBeadas.beadottcucc = this.beadashelye.value.ghl + '';
    this.ezBeadas.beadoazonosito = this.ezFelhasznalo?.azonosito + '';
    this.ezBeadas.feladat = this.ezFeladat?.gid + '';
    this.ezBeadas.beadasdatuma = new Date();
    if(this.ezFeladat?.beadashi! < this.ezBeadas.beadasdatuma){
      this.ezBeadas.ertekelnikell = this.ezFeladat?.kesvebeadvaertekelni!;
    }
    else{
      this.ezBeadas.ertekelnikell = this.ezFeladat?.ertekelnikell!;
    }
    this.ds.ujBeadas(this.ezBeadas).then(() => {
      this.rou.navigateByUrl("/attekinto");
    });
  }
}
