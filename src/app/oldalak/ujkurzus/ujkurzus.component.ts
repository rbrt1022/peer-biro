import {
  Component,
  Input,
  inject,
  computed,
  model,
  signal,
  OnInit,
} from '@angular/core';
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
  ValidationErrors,
  ValidatorFn,
} from '@angular/forms';
import { IpbKurzus } from '../../kozos/adatmodellek/data';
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
export class UjkurzusComponent implements OnInit {
  protected toltesfolymatban = true;
  @Input() public ezKurzus: IpbKurzus = {
    nev: '',
    kurzuskod: '',
    oktatok: [],
    hallgatok: [],
  };
  @Input() public szerkmod: boolean = false;

  protected osszesOktato: string[] = [];
  protected foglaltKurzuskodok: string[] = [];

  private _formBuilder = inject(FormBuilder);
  private _dataService = inject(DataService);
  private _router = inject(Router);

  private _snackBar = inject(MatSnackBar);
  protected firstFormGroup = this._formBuilder.group({
    kurzusnev: ['', Validators.required],
    kurzuskod: ['', Validators.required],
  });
  protected isLinear = false;

  async ngOnInit(): Promise<void> {
    const lekeresek: Promise<unknown>[] = [
      this._dataService.lekerOsszesOktato().then((oktatok) => {
        this.osszesOktato = oktatok;
      }),
    ];
    if (!this.szerkmod) {
      lekeresek.push(
        this._dataService.lekerOsszesKurzuskod().then((kodok) => {
          this.foglaltKurzuskodok = kodok;
          this.firstFormGroup.controls.kurzuskod.addValidators(
            this.egyediKurzuskodValidator(),
          );
          this.firstFormGroup.controls.kurzuskod.updateValueAndValidity();
        }),
      );
    }
    await Promise.all(lekeresek);
    if (this.szerkmod && this.ezKurzus) {
      this.firstFormGroup.patchValue({
        kurzusnev: this.ezKurzus.nev,
        kurzuskod: this.ezKurzus.kurzuskod,
      });
      this.oktatok.update((oktatok) => [...oktatok, ...this.ezKurzus!.oktatok]);
    }
    this.toltesfolymatban = false;
  }

  protected kurzusletrehozasa(): void {
    this.toltesfolymatban = true;
    this.ezKurzus.kurzuskod = this.firstFormGroup.value.kurzuskod + '';
    this.ezKurzus.nev = this.firstFormGroup.value.kurzusnev + '';
    this.ezKurzus.oktatok = this.oktatok();
    this.firstFormGroup.controls.kurzuskod.markAsTouched();
    this.firstFormGroup.controls.kurzuskod.updateValueAndValidity();
    if (this.firstFormGroup.controls.kurzuskod.hasError('foglaltKurzuskod')) {
      this._snackBar.open('Ez a kurzuskód már használatban van.', 'Rendben');
      this.toltesfolymatban = false;
      return;
    }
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

  private egyediKurzuskodValidator(): ValidatorFn {
    return (control): ValidationErrors | null => {
      const kod: string = String(control.value ?? '')
        .trim()
        .toLocaleLowerCase();
      return kod &&
        this.foglaltKurzuskodok.some(
          (foglalt) => foglalt.trim().toLocaleLowerCase() === kod,
        )
        ? { foglaltKurzuskod: true }
        : null;
    };
  }

  protected kurzusUjAdatokkal: IpbKurzus = {
    kurzuskod: '',
    nev: '',
    oktatok: [],
    hallgatok: [],
  };

  protected kurzusmodositasa(): void {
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

  protected readonly separatorKeysCodes: number[] = [ENTER, COMMA];
  protected readonly kivalasztottOktato = model('');
  protected readonly oktatok = signal<string[]>([]);

  protected readonly oktatokListaja = computed(() => {
    const kivalasztottOktato: string = this.kivalasztottOktato().toLowerCase();
    return kivalasztottOktato
      ? this.osszesOktato.filter((oktato) =>
          oktato.toLowerCase().includes(kivalasztottOktato),
        )
      : this.osszesOktato.slice();
  });

  protected readonly announcer = inject(LiveAnnouncer);

  protected hozzaadd(event: MatChipInputEvent): void {
    const value: string = (event.value || '').trim();

    if (value) {
      this.oktatok.update((oktatok) => [...oktatok, value]);
    }

    // Clear the input value
    this.kivalasztottOktato.set('');
  }

  protected elvesz(oktato: string): void {
    this.oktatok.update((oktatok) => {
      const index: number = oktatok.indexOf(oktato);
      if (index < 0) {
        return oktatok;
      }

      oktatok.splice(index, 1);
      this.announcer.announce(`Removed ${oktato}`);
      return [...oktatok];
    });
  }

  protected kivalaszt(event: MatAutocompleteSelectedEvent): void {
    this.oktatok.update((oktatok) => [...oktatok, event.option.viewValue]);
    this.kivalasztottOktato.set('');
    event.option.deselect();
  }
}
