import { IpbKurzus } from '../../kozos/adatszerkezetek/data';
import { TarolosService } from '../../kozos/service/tarolos/tarolos.service';
import { MatCard, MatCardContent } from '@angular/material/card';
import { LiveAnnouncer } from '@angular/cdk/a11y';
import { COMMA, ENTER } from '@angular/cdk/keycodes';
import {
  Component,
  computed,
  inject,
  model,
  signal,
  OnInit,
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
import { MatSnackBar } from '@angular/material/snack-bar';
import { firstValueFrom } from 'rxjs';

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
export class HallgatohozzaadasComponent implements OnInit {
  protected ezKurzus: IpbKurzus | undefined;
  protected frissitettKurzus: IpbKurzus | undefined;
  protected osszesHallgato: string[] = [];

  private readonly _snackBar = inject(MatSnackBar);
  private readonly _dataService: DataService = inject(DataService);
  private readonly _tarolosService: TarolosService = inject(TarolosService);
  private readonly _router: Router = inject(Router);

  async ngOnInit(): Promise<void> {
    this.ezKurzus = await firstValueFrom(this._tarolosService.aktualisKurzus$);
    this.frissitettKurzus = this.ezKurzus;
    this.osszesHallgato = await this._dataService.lekerOsszesHallgato();
    this.hallgatok.update((hallgatok) => [
      ...hallgatok,
      ...this.ezKurzus!.hallgatok,
    ]);
  }

  protected hallgatotadjhozza(): void {
    this.frissitettKurzus!.hallgatok = this.hallgatok();
    this._dataService
      .kurzusModositas(this.ezKurzus!, this.frissitettKurzus!)
      .then(() => {
        this._snackBar.open(
          'Agyatlan tökfejek listája módosítva!',
          'Tökéletes',
        );
        this._router.navigateByUrl('/nevsor', { replaceUrl: true });
      })
      .catch((error) => {
        alert('Hiba történt a hallgatók hozzáadásakor: ' + error);
      });
  }

  protected readonly separatorKeysCodes: number[] = [ENTER, COMMA];
  protected readonly kivalasztottHallgato = model('');
  protected readonly hallgatok = signal<string[]>([]);

  protected readonly hallgatokListaja = computed(() => {
    const kivalasztottHallgato: string =
      this.kivalasztottHallgato().toLowerCase();
    return kivalasztottHallgato
      ? this.osszesHallgato.filter((hallgato) =>
          hallgato.toLowerCase().includes(kivalasztottHallgato),
        )
      : this.osszesHallgato.slice();
  });

  private readonly _announcer = inject(LiveAnnouncer);

  protected hozzaadd(event: MatChipInputEvent): void {
    const value: string = (event.value || '').trim();

    if (value) {
      this.hallgatok.update((hallgatok) => [...hallgatok, value]);
    }

    this.kivalasztottHallgato.set('');
  }

  protected elvesz(hallgato: string): void {
    this.hallgatok.update((hallgatok) => {
      const index: number = hallgatok.indexOf(hallgato);
      if (index < 0) {
        return hallgatok;
      }

      hallgatok.splice(index, 1);
      this._announcer.announce(`Removed ${hallgato}`);
      return [...hallgatok];
    });
  }

  protected kivalaszt(event: MatAutocompleteSelectedEvent): void {
    this.hallgatok.update((hallgatok) => [
      ...hallgatok,
      event.option.viewValue,
    ]);
    this.kivalasztottHallgato.set('');
    event.option.deselect();
  }
}
