import { Component, inject } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { DataService } from '../../kozos/service/data/data.service';
import { FormBuilder, Validators, FormsModule, ReactiveFormsModule } from '@angular/forms';
import { Beadas } from '../../kozos/adatszerkezetek/data';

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
  constructor(private ds: DataService) {}
  private _formBuilder = inject(FormBuilder);

  beadashelye = this._formBuilder.group({
    ghl: ['', Validators.required],
  });

  egyBeadas: Partial<Beadas> = {
    beadoazonosito: '',
    beadottcucc: '',
    beadasdatuma: new Date(),
    feladat: '',
    ertekelnikell: 0,
    ertekelt: 0,
    statusz: 'masertekelese'
  };

  beadasletrehozasa() {
    this.egyBeadas.beadottcucc = this.beadashelye.value.ghl + '';
    this.ds.ujBeadas(this.egyBeadas);
  }
}
