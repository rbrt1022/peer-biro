import { Component } from '@angular/core';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatDatepickerModule } from '@angular/material/datepicker';
import { MatNativeDateModule } from '@angular/material/core';
import { MatButtonModule } from '@angular/material/button';
import {MatStepperModule} from '@angular/material/stepper';
import {FormBuilder, Validators, FormsModule, ReactiveFormsModule} from '@angular/forms';
import { inject } from '@angular/core';
import { UjszempontComponent } from './ujszempont/ujszempont.component';
import { Feladat } from '../../kozos/adatszerkezetek/data';
import { DatePipe } from '@angular/common'; //Beépített cucc
import { DataService } from '../../kozos/service/data/data.service';
import { TarolosService } from '../../kozos/service/tarolos/tarolos.service';
import { Router } from '@angular/router';
import { take } from 'rxjs';
import { Kurzus } from '../../kozos/adatszerkezetek/data';
import { Input } from '@angular/core';



@Component({
  selector: 'app-ujfeladat',
  imports: [
    MatFormFieldModule,
    MatInputModule,
    MatDatepickerModule,
    MatNativeDateModule,
    MatButtonModule,
    MatStepperModule,
    FormsModule, 
    ReactiveFormsModule,
    //UjszempontComponent,
    DatePipe,
  ],
  //standalone: true,
  templateUrl: './ujfeladat.component.html',
  styleUrl: './ujfeladat.component.scss'
})
export class UjfeladatComponent {

  constructor(private ds: DataService, private tser: TarolosService, private rou: Router){}

  //kurzusnev = ""
  ezKurzus!: Kurzus | undefined;

  @Input() szerkmod: boolean = false;
  @Input() ezFeladat: Feladat | undefined = {
    gid: "",
    nev: "",
    beadashi: new Date(),
    utolagosbeadashi: new Date(),
    ertekeleshi: new Date(),
    ertekelnikell: 0,
    kesvebeadvaertekelni: 0,
    szempontok: [], //Szempont.gid
    beadta: [], //h-s azonosítók
    kurzuskod: "",
  }


  hiba = "";

  ngOnInit(){
    if (this.szerkmod && this.ezFeladat) {
      this.firstFormGroup.patchValue({
        feladatneve: this.ezFeladat.nev,
        ertekeleseksz: this.ezFeladat.ertekelnikell + "",
        ertekelesekszke: this.ezFeladat.kesvebeadvaertekelni + "",
      });
    }
    /*if (this.tser.setAktualisKurzus === undefined)
    {
      this.rou.navigateByUrl('/kurzusok');
    }
    else{
      this.kurzusnev = this.tser.kurzusnev + ""
      this.ezFeladat.kurzuskod = this.tser.kurzuskod
    }*/
    this.tser.aktualisKurzus$.pipe(take(1)).subscribe(adat => this.ezKurzus = adat)
  }
  
  private _formBuilder = inject(FormBuilder);

  firstFormGroup = this._formBuilder.group({
    feladatneve: ['', Validators.required],
    beadashi: ['', Validators.required],
    utobeadashi: ['', Validators.required],
    ertekeleshi: ['', Validators.required],
    ertekeleseksz: ['', Validators.required],
    ertekelesekszke: ['', Validators.required],
  });
  secondFormGroup = this._formBuilder.group({
    secondCtrl: ['', Validators.required],
  });
  

  szempontok: number[] = [0];

  szphadas() {
    this.szempontok.push(this.szempontok.length)
  }

  feladatletrehozasa()
  {
    this.ezFeladat!.nev = this.firstFormGroup.value.feladatneve + '';
    this.ezFeladat!.beadashi = new Date(this.firstFormGroup.value.beadashi+ '');
    this.ezFeladat!.utolagosbeadashi = new Date(this.firstFormGroup.value.utobeadashi + '');
    this.ezFeladat!.ertekeleshi = new Date(this.firstFormGroup.value.ertekeleshi+ '');
    this.ezFeladat!.ertekelnikell = Number(this.firstFormGroup.value.ertekeleseksz);
    this.ezFeladat!.kesvebeadvaertekelni = Number(this.firstFormGroup.value.ertekelesekszke);
    this.ezFeladat!.kurzuskod = this.ezKurzus!.kurzuskod;
    try {
      this.ds.ujFeladat(this.ezFeladat).then(() => {
      this.rou.navigate(['/feladatok'])
      //this.hiba = "Létrejött a kurzus"
    });
    } catch (error) {
      this.hiba = error + ""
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
    beadta: [],
    kurzuskod: ''
  };

  feladatmodositasa()
  {
    this.feladatUjAdatokkal.nev = this.firstFormGroup.value.feladatneve + '';
    this.feladatUjAdatokkal.beadashi = new Date(this.firstFormGroup.value.beadashi+ '');
    this.feladatUjAdatokkal.utolagosbeadashi = new Date(this.firstFormGroup.value.utobeadashi + '');
    this.feladatUjAdatokkal.ertekeleshi = new Date(this.firstFormGroup.value.ertekeleshi+ '');
    this.feladatUjAdatokkal.ertekelnikell = Number(this.firstFormGroup.value.ertekeleseksz);
    this.feladatUjAdatokkal.kesvebeadvaertekelni = Number(this.firstFormGroup.value.ertekelesekszke);
    this.feladatUjAdatokkal.gid = this.ezFeladat!.gid;
    this.feladatUjAdatokkal.szempontok = this.ezFeladat!.szempontok;
    this.feladatUjAdatokkal.beadta = this.ezFeladat!.beadta;
    this.feladatUjAdatokkal.kurzuskod = this.ezFeladat!.kurzuskod;
    try {
      this.ds.feladatModositas(this.ezFeladat!, this.feladatUjAdatokkal).then(() => {
      this.rou.navigate(['/feladatok'])
    });
    } catch (error) {
      this.hiba = error + ""
    }
  }
}