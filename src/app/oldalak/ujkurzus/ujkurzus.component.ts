import { Component, Input } from '@angular/core';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatDatepickerModule } from '@angular/material/datepicker';
import { MatNativeDateModule } from '@angular/material/core';
import { MatButtonModule } from '@angular/material/button';
import { MatStepperModule } from '@angular/material/stepper';
import {
  FormBuilder,
  Validators,
  FormsModule,
  ReactiveFormsModule,
} from '@angular/forms';
import { inject } from '@angular/core';
import { Kurzus } from '../../kozos/adatszerkezetek/data';
import { DataService } from '../../kozos/service/data/data.service';
import { Router } from '@angular/router';
import { LiveAnnouncer } from '@angular/cdk/a11y';
import { COMMA, ENTER } from '@angular/cdk/keycodes';
import {
  MatAutocompleteModule,
  type MatAutocompleteSelectedEvent,
} from '@angular/material/autocomplete';
import {
  type MatChipInputEvent,
  MatChipsModule,
} from '@angular/material/chips';
import { computed, model, signal } from '@angular/core';
import { MatIcon } from '@angular/material/icon';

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
    MatAutocompleteModule,
    MatChipsModule,
    MatIcon,
  ],
  templateUrl: './ujkurzus.component.html',
  styleUrl: './ujkurzus.component.scss',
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
    hallgatok: [],
  };
  @Input() szerkmod: boolean = false;

  osszesOktato: string[] = [];

  private _formBuilder = inject(FormBuilder);
  constructor(
    private ds: DataService,
    private rou: Router,
  ) {}

  firstFormGroup = this._formBuilder.group({
    kurzusnev: ['', Validators.required],
    kurzuskod: ['', Validators.required],
  });
  isLinear = false;

  async ngOnInit() {
    if (this.szerkmod && this.ezKurzus) {
      this.firstFormGroup.patchValue({
        kurzusnev: this.ezKurzus.nev,
        kurzuskod: this.ezKurzus.kurzuskod,
      });
      this.osszesOktato = await this.ds.lekerOsszesOktato();
      this.oktatok.update((oktatok) => [...oktatok, ...this.ezKurzus!.oktatok]);
    }
  }

  kurzusletrehozasa(): void {
    /*console.log(this.firstFormGroup.value.kurzuskod)*/
    this.ezKurzus.kurzuskod = this.firstFormGroup.value.kurzuskod + '';
    this.ezKurzus.nev = this.firstFormGroup.value.kurzusnev + '';
    //this.ezKurzus.oktatok = this.secondFormGroup.value.oktatok?.split(';');
    /*this.ezKurzus.oktatok = this.secondFormGroup.value.oktatok!
    ?.split(';')                       // feldarabolja
    .map(o => o.trim())                // levágja a felesleges szóközöket
    .filter(o => o.length > 0);  */ // kiszűri az üreseket
    this.kurzusUjAdatokkal.oktatok = this.oktatok();

    this.ds.ujKurzus(this.ezKurzus).then(() => {
      this.rou.navigate(['/kurzusok']);
    });
  }

  kurzusUjAdatokkal: Kurzus = {
    kurzuskod: '',
    nev: '',
    oktatok: [],
    hallgatok: [],
  };

  kurzusmodositasa(): void {
    this.kurzusUjAdatokkal.kurzuskod = this.firstFormGroup.value.kurzuskod + '';
    this.kurzusUjAdatokkal.nev = this.firstFormGroup.value.kurzusnev + '';
    //this.ezKurzus.oktatok = this.secondFormGroup.value.oktatok?.split(';');
    /*this.kurzusUjAdatokkal.oktatok = this.secondFormGroup.value.oktatok!
    ?.split(';')                       // feldarabolja
    .map(o => o.trim())                // levágja a felesleges szóközöket
    .filter(o => o.length > 0);  */ // kiszűri az üreseket
    this.kurzusUjAdatokkal.oktatok = this.oktatok();
    this.kurzusUjAdatokkal.hallgatok = this.ezKurzus.hallgatok;

    this.ds.kurzusModositas(this.ezKurzus, this.kurzusUjAdatokkal).then(() => {
      this.rou.navigate(['/kurzusok']);
    });
  }

  readonly separatorKeysCodes: number[] = [ENTER, COMMA];
  readonly kivalasztottOktato = model('');
  readonly oktatok = signal<string[]>([]);

  readonly oktatokListaja = computed(() => {
    const kivalasztottOktato = this.kivalasztottOktato().toLowerCase();
    return kivalasztottOktato
      ? this.osszesOktato.filter((oktato) =>
          oktato.toLowerCase().includes(kivalasztottOktato),
        )
      : this.osszesOktato.slice();
  });

  readonly announcer = inject(LiveAnnouncer);

  hozzaadd(event: MatChipInputEvent): void {
    const value = (event.value || '').trim();

    if (value) {
      this.oktatok.update((oktatok) => [...oktatok, value]);
    }

    // Clear the input value
    this.kivalasztottOktato.set('');
  }

  elvesz(oktato: string): void {
    this.oktatok.update((oktatok) => {
      const index = oktatok.indexOf(oktato);
      if (index < 0) {
        return oktatok;
      }

      oktatok.splice(index, 1);
      this.announcer.announce(`Removed ${oktato}`);
      return [...oktatok];
    });
  }

  kivalaszt(event: MatAutocompleteSelectedEvent): void {
    this.oktatok.update((oktatok) => [...oktatok, event.option.viewValue]);
    this.kivalasztottOktato.set('');
    event.option.deselect();
  }
}
