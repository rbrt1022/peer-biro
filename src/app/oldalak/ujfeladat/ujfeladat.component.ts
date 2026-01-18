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
    UjszempontComponent,
    DatePipe,
  ],
  //standalone: true,
  templateUrl: './ujfeladat.component.html',
  styleUrl: './ujfeladat.component.scss'
})
export class UjfeladatComponent {

  constructor(private ds: DataService, private tser: TarolosService, private rou: Router){}

  kurzusnev = ""
  ezKurzus!: Kurzus | undefined;

  egyFeladat: Partial<Feladat> = {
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
    /*if (this.tser.setAktualisKurzus === undefined)
    {
      this.rou.navigateByUrl('/kurzusok');
    }
    else{
      this.kurzusnev = this.tser.kurzusnev + ""
      this.egyFeladat.kurzuskod = this.tser.kurzuskod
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
    this.egyFeladat.nev = this.firstFormGroup.value.feladatneve + '';
    this.egyFeladat.beadashi = new Date(this.firstFormGroup.value.beadashi+ '');
    this.egyFeladat.utolagosbeadashi = new Date(this.firstFormGroup.value.utobeadashi + '');
    this.egyFeladat.ertekeleshi = new Date(this.firstFormGroup.value.ertekeleshi+ '');
    this.egyFeladat.ertekelnikell = Number(this.firstFormGroup.value.ertekeleseksz);
    this.egyFeladat.kesvebeadvaertekelni = Number(this.firstFormGroup.value.ertekelesekszke);
    try {
      this.ds.ujFeladat(this.egyFeladat).then(() => {
      this.rou.navigate(['/feladatok'])
      //this.hiba = "Létrejött a kurzus"
    });
    } catch (error) {
      this.hiba = error + ""
    }
    

    
  }
}
