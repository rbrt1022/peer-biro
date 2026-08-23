import { Component } from '@angular/core';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatDatepickerModule } from '@angular/material/datepicker';
import { MatNativeDateModule } from '@angular/material/core';
import { MatButtonModule } from '@angular/material/button';
import { MatStepperModule } from '@angular/material/stepper';
import { UjkurzusComponent } from '../ujkurzus/ujkurzus.component';
import { IpbKurzus } from '../../kozos/adatszerkezetek/data';
import { TarolosService } from '../../kozos/service/tarolos/tarolos.service';
import { take } from 'rxjs/operators';

@Component({
  selector: 'app-kurzusszerkesztes',
  imports: [
    MatFormFieldModule,
    MatInputModule,
    MatDatepickerModule,
    MatNativeDateModule,
    MatButtonModule,
    MatStepperModule,
    UjkurzusComponent,
  ],
  templateUrl: './kurzusszerkesztes.component.html',
})

//TODO: Kurzusszerkesztés ne legyen külön komponens.
export class KurzusszerkesztesComponent {
  szerkmod: boolean = true;
  ezKurzus?: IpbKurzus | undefined;

  constructor(private tser: TarolosService) {}
  ngOnInit() {
    this.tser.aktualisKurzus$
      .pipe(take(1))
      .subscribe((adat) => (this.ezKurzus = adat));
  }
}
