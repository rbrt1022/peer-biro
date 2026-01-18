import { Component, Input } from '@angular/core';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatDatepickerModule } from '@angular/material/datepicker';
import { MatNativeDateModule } from '@angular/material/core';
import { MatButtonModule } from '@angular/material/button';
import { MatStepperModule } from '@angular/material/stepper';
import { FormBuilder, Validators, FormsModule, ReactiveFormsModule } from '@angular/forms';
import { inject } from '@angular/core';
import { Kurzus } from '../../kozos/adatszerkezetek/data';
import { DataService } from '../../kozos/service/data/data.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-ujkurzus',
  imports: [
    MatFormFieldModule,
    MatInputModule,
    MatDatepickerModule,
    MatNativeDateModule,
    MatButtonModule,
    MatStepperModule,
    FormsModule, 
    ReactiveFormsModule,
  ],
  templateUrl: './ujkurzus.component.html',
  styleUrl: './ujkurzus.component.scss'
})
export class UjkurzusComponent {
  /*ezKurzus: Kurzus = {
    nev: '',
    kurzuskod: '',
    oktatok: [],
    hallgatok: []
  };*/
  @Input() ezKurzus: Kurzus = {
    nev: '',
    kurzuskod: '',
    oktatok: [],
    hallgatok: []
  };
  @Input() szerkmod: boolean = false;
  
  private _formBuilder = inject(FormBuilder);
  constructor(private ds: DataService, private rou: Router){}

  firstFormGroup = this._formBuilder.group({
    kurzusnev: ['', Validators.required],
    kurzuskod: ['', Validators.required],
  });
  secondFormGroup = this._formBuilder.group({
    oktatok: ['', Validators.required],
  });
  isLinear = false;

  ngOnInit() {
    if (this.szerkmod && this.ezKurzus) {
      this.firstFormGroup.patchValue({
        kurzusnev: this.ezKurzus.nev,
        kurzuskod: this.ezKurzus.kurzuskod
      });
      this.secondFormGroup.patchValue({
        oktatok: this.ezKurzus.oktatok?.join('; ')
      });
    }
  }

  kurzusletrehozasa(): void
  {
    /*console.log(this.firstFormGroup.value.kurzuskod)*/
    this.ezKurzus.kurzuskod = this.firstFormGroup.value.kurzuskod+'';
    this.ezKurzus.nev = this.firstFormGroup.value.kurzusnev+'';
    //this.ezKurzus.oktatok = this.secondFormGroup.value.oktatok?.split(';');
    this.ezKurzus.oktatok = this.secondFormGroup.value.oktatok!
    ?.split(';')                       // feldarabolja
    .map(o => o.trim())                // levágja a felesleges szóközöket
    .filter(o => o.length > 0);        // kiszűri az üreseket

    this.ds.ujKurzus(this.ezKurzus).then(() => {
      this.rou.navigate(['/kurzusok'])
    });
    
  }

  kurzusUjAdatokkal: Kurzus = {
    kurzuskod: '',
    nev: '',
    oktatok: [],
    hallgatok: []
  };

  kurzusmodositasa(): void
  {
    this.kurzusUjAdatokkal.kurzuskod = this.firstFormGroup.value.kurzuskod+'';
    this.kurzusUjAdatokkal.nev = this.firstFormGroup.value.kurzusnev+'';
    //this.ezKurzus.oktatok = this.secondFormGroup.value.oktatok?.split(';');
    this.kurzusUjAdatokkal.oktatok = this.secondFormGroup.value.oktatok!
    ?.split(';')                       // feldarabolja
    .map(o => o.trim())                // levágja a felesleges szóközöket
    .filter(o => o.length > 0);        // kiszűri az üreseket

    this.ds.kurzusModositas(this.ezKurzus,this.kurzusUjAdatokkal).then(() => {
      this.rou.navigate(['/kurzusok'])
    });
  }
}
