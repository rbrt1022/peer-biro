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
import { ToltokepernyoComponent } from '../../kozos/toltokepernyo/toltokepernyo.component';
import { MatSnackBar } from '@angular/material/snack-bar';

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
    ToltokepernyoComponent,
  ],
  templateUrl: './ujkurzus.component.html',
  styleUrl: './ujkurzus.component.scss',
})
export class UjkurzusComponent {
  toltesfolymatban = true;
  @Input() ezKurzus: Kurzus = {
    nev: '',
    kurzuskod: '',
    oktatok: [],
    hallgatok: [],
  };
  @Input() szerkmod: boolean = false;

  osszesOktato: string[] = [];

  private _formBuilder = inject(FormBuilder);
  private _dataService = inject(DataService);
  private _router = inject(Router);

  private _snackBar = inject(MatSnackBar);
  firstFormGroup = this._formBuilder.group({
    kurzusnev: ['', Validators.required],
    kurzuskod: ['', Validators.required],
  });
  isLinear = false;

  async ngOnInit() {
    this.osszesOktato = await this._dataService.lekerOsszesOktato();
    if (this.szerkmod && this.ezKurzus) {
      this.firstFormGroup.patchValue({
        kurzusnev: this.ezKurzus.nev,
        kurzuskod: this.ezKurzus.kurzuskod,
      });
      this.oktatok.update((oktatok) => [...oktatok, ...this.ezKurzus!.oktatok]);
    }
    this.toltesfolymatban = false;
  }

  kurzusletrehozasa(): void {
    this.toltesfolymatban = true;
    this.ezKurzus.kurzuskod = this.firstFormGroup.value.kurzuskod + '';
    this.ezKurzus.nev = this.firstFormGroup.value.kurzusnev + '';
    this.ezKurzus.oktatok = this.oktatok();
    if (this.ezKurzus.nev === '' || this.ezKurzus.kurzuskod === '') {
      this._snackBar.open(
        'Na, hogyan ismerjünk fel egy kurzust kód és név nélkül?',
        'Sehogy',
      );
      this.toltesfolymatban = false;
      return;
    }

    this._dataService.ujKurzus(this.ezKurzus).then(() => {
      this._snackBar.open('A kurzus létrehozva!', 'Trollolololollo!');
      this._router.navigate(['/kurzusok'], { replaceUrl: true });
    });
  }

  kurzusUjAdatokkal: Kurzus = {
    kurzuskod: '',
    nev: '',
    oktatok: [],
    hallgatok: [],
  };

  kurzusmodositasa(): void {
    this.toltesfolymatban = true;
    this.kurzusUjAdatokkal.kurzuskod = this.firstFormGroup.value.kurzuskod + '';
    this.kurzusUjAdatokkal.nev = this.firstFormGroup.value.kurzusnev + '';
    this.kurzusUjAdatokkal.oktatok = this.oktatok();
    this.kurzusUjAdatokkal.hallgatok = this.ezKurzus.hallgatok;
    if (this.ezKurzus.nev === '' || this.ezKurzus.kurzuskod === '') {
      this._snackBar.open(
        'Na, hogyan ismerjünk fel egy kurzust kód és név nélkül?',
        'Sehogy',
      );
      this.toltesfolymatban = false;
      return;
    }
    this._dataService
      .kurzusModositas(this.ezKurzus, this.kurzusUjAdatokkal)
      .then(() => {
        this._snackBar.open('A kurzus létrehozva!', 'Trollolololollo!');
        this._router.navigate(['/kurzusok'], { replaceUrl: true });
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
