import { Component } from '@angular/core';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatDatepickerModule } from '@angular/material/datepicker';
import { MatNativeDateModule } from '@angular/material/core';
import { MatButtonModule } from '@angular/material/button';
import {MatStepperModule} from '@angular/material/stepper';
import {FormBuilder, Validators, FormsModule, ReactiveFormsModule} from '@angular/forms';
import { inject } from '@angular/core';
import { Kurzus } from '../../kozos/adatszerkezetek/data';
import { DataService } from '../../kozos/service/data/data.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-kurzusszerkesztes',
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
  templateUrl: './kurzusszerkesztes.component.html',
  styleUrl: './kurzusszerkesztes.component.scss'
})
export class KurzusszerkesztesComponent {
  egyKurzus: Kurzus = {
    nev: '',
    kurzuskod: '',
    oktatok: [],
    hallgatok: []
  };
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

  kurzusletrehozasa(): void
  {
    /*console.log(this.firstFormGroup.value.kurzuskod)*/
    this.egyKurzus.kurzuskod = this.firstFormGroup.value.kurzuskod+'';
    this.egyKurzus.nev = this.firstFormGroup.value.kurzusnev+'';
    //this.egyKurzus.oktatok = this.secondFormGroup.value.oktatok?.split(';');
    this.egyKurzus.oktatok = this.secondFormGroup.value.oktatok!
    ?.split(';')                       // feldarabolja
    .map(o => o.trim())                // levágja a felesleges szóközöket
    .filter(o => o.length > 0);        // kiszűri az üreseket

    this.ds.ujKurzus(this.egyKurzus).then(() => {
      this.rou.navigate(['/kurzusok'])
    });
    
  }
}
