import { OnInit } from '@angular/core';
import { Kurzus } from '../../kozos/adatszerkezetek/data';
import { TarolosService } from '../../kozos/service/tarolos/tarolos.service';
import { MatCard, MatCardContent } from '@angular/material/card';
import { LiveAnnouncer } from '@angular/cdk/a11y';
import { COMMA, ENTER } from '@angular/cdk/keycodes';
import {
  ChangeDetectionStrategy,
  Component,
  computed,
  inject,
  model,
  signal,
} from '@angular/core';
import { FormsModule } from '@angular/forms';
import {
  MatAutocompleteModule,
  type MatAutocompleteSelectedEvent,
} from '@angular/material/autocomplete';
import {
  type MatChipInputEvent,
  MatChipsModule,
} from '@angular/material/chips';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatIconModule } from '@angular/material/icon';
import { DataService } from '../../kozos/service/data/data.service';
import { MatButtonModule } from '@angular/material/button';
import { Router } from '@angular/router';
import { take } from 'rxjs/operators';
import { MatSnackBar } from '@angular/material/snack-bar';

@Component({
  selector: 'app-hallgatohozzaadas',
  imports: [
    MatCard,
    MatCardContent,
    MatFormFieldModule,
    MatAutocompleteModule,
    MatChipsModule,
    MatIconModule,
    FormsModule,
    MatButtonModule,
  ],
  templateUrl: './hallgatohozzaadas.component.html',
})
export class HallgatohozzaadasComponent {
  ezKurzus: Kurzus | undefined;
  frissitettKurzus: Kurzus | undefined;
  osszesHallgato: string[] = [];

  private _snackBar = inject(MatSnackBar);
  constructor(
    private tser: TarolosService,
    private dser: DataService,
    private rou: Router,
  ) {}

  async ngOnInit() {
    this.tser.aktualisKurzus$
      .pipe(take(1))
      .subscribe((adat) => (this.ezKurzus = adat));
    this.tser.aktualisKurzus$
      .pipe(take(1))
      .subscribe((adat) => (this.frissitettKurzus = adat));
    this.osszesHallgato = await this.dser.lekerOsszesHallgato();
    console.log('Szerkesztés előtt' + this.frissitettKurzus);
    this.hallgatok.update((hallgatok) => [
      ...hallgatok,
      ...this.ezKurzus!.hallgatok,
    ]);
  }

  hallgatotadjhozza() {
    this.frissitettKurzus!.hallgatok = this.hallgatok();
    console.log('Szerkesztés után' + this.frissitettKurzus);
    this.dser
      .kurzusModositas(this.ezKurzus!, this.frissitettKurzus!)
      .then(() => {
        this._snackBar.open(
          'Agyatlan tökfejek listája módosítva!',
          'Tökéletes',
        );
        this.rou.navigateByUrl('/nevsor');
      })
      .catch((error) => {
        alert('Hiba történt a hallgatók hozzáadásakor: ' + error);
      });
  }

  readonly separatorKeysCodes: number[] = [ENTER, COMMA];
  readonly kivalasztottHallgato = model('');
  readonly hallgatok = signal<string[]>([]);

  readonly hallgatokListaja = computed(() => {
    const kivalasztottHallgato = this.kivalasztottHallgato().toLowerCase();
    return kivalasztottHallgato
      ? this.osszesHallgato.filter((hallgato) =>
          hallgato.toLowerCase().includes(kivalasztottHallgato),
        )
      : this.osszesHallgato.slice();
  });

  readonly announcer = inject(LiveAnnouncer);

  hozzaadd(event: MatChipInputEvent): void {
    const value = (event.value || '').trim();

    if (value) {
      this.hallgatok.update((hallgatok) => [...hallgatok, value]);
    }

    // Clear the input value
    this.kivalasztottHallgato.set('');
  }

  elvesz(hallgato: string): void {
    this.hallgatok.update((hallgatok) => {
      const index = hallgatok.indexOf(hallgato);
      if (index < 0) {
        return hallgatok;
      }

      hallgatok.splice(index, 1);
      this.announcer.announce(`Removed ${hallgato}`);
      return [...hallgatok];
    });
  }

  kivalaszt(event: MatAutocompleteSelectedEvent): void {
    this.hallgatok.update((hallgatok) => [
      ...hallgatok,
      event.option.viewValue,
    ]);
    this.kivalasztottHallgato.set('');
    event.option.deselect();
  }
}
