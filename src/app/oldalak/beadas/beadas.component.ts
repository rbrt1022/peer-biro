import {
  Component,
  inject,
  computed,
  Signal,
  DestroyRef,
  OnInit,
} from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { DataService } from '../../kozos/service/data/data.service';
import {
  FormBuilder,
  Validators,
  FormsModule,
  ReactiveFormsModule,
} from '@angular/forms';
import {
  IpbBeadas,
  IpbFelhasznalo,
  IpbFeladat,
  IpbKurzus,
} from '../../kozos/adatszerkezetek/data';
import { TarolosService } from '../../kozos/service/tarolos/tarolos.service';
import { map } from 'rxjs/operators';
import { Router } from '@angular/router';
import { takeUntilDestroyed, toSignal } from '@angular/core/rxjs-interop';
import { firstValueFrom, interval } from 'rxjs';
import { MatSnackBar } from '@angular/material/snack-bar';
import { ToltokepernyoComponent } from '../../kozos/toltokepernyo/toltokepernyo.component';

@Component({
  selector: 'app-beadas',
  standalone: true,
  imports: [
    MatButtonModule,
    MatCardModule,
    MatFormFieldModule,
    MatInputModule,
    FormsModule,
    ReactiveFormsModule,
    ToltokepernyoComponent,
  ],
  templateUrl: './beadas.component.html',
  styleUrl: './beadas.component.scss',
})
export class BeadasComponent implements OnInit {
  protected toltesfolymatban = false;
  private _snackBar = inject(MatSnackBar);
  private readonly _dataService: DataService = inject(DataService);
  private readonly _tarolosService: TarolosService = inject(TarolosService);
  private readonly _router: Router = inject(Router);
  private _formBuilder = inject(FormBuilder);

  protected ezFelhasznalo: IpbFelhasznalo | undefined;
  protected ezFeladat: IpbFeladat | undefined;
  protected ezKurzus: IpbKurzus | undefined;

  private dref: DestroyRef = inject(DestroyRef);
  protected readonly most = toSignal(
    interval(1000).pipe(
      map(() => new Date()),
      takeUntilDestroyed(this.dref),
    ),
    {
      initialValue: new Date(),
    },
  );

  protected beadasHataridoLejart: Signal<boolean> = computed(() => {
    // eslint-disable-next-line @typescript-eslint/no-non-null-asserted-optional-chain
    if (this.ezFeladat?.beadashi! < this.most()) {
      return true;
    }
    return false;
  });
  protected kesedelmesBeadasHataridoLejart: Signal<boolean> = computed(() => {
    // eslint-disable-next-line @typescript-eslint/no-non-null-asserted-optional-chain
    if (this.ezFeladat?.utolagosbeadashi! < this.most()) {
      return true;
    }
    return false;
  });

  async ngOnInit(): Promise<void> {
    this.ezFelhasznalo = await firstValueFrom(
      this._tarolosService.felhasznalo$,
    );
    this.ezFeladat = await firstValueFrom(
      this._tarolosService.aktualisFeladat$,
    );
    this.ezKurzus = await firstValueFrom(this._tarolosService.aktualisKurzus$);
  }

  protected beadashelye = this._formBuilder.group({
    ghl: ['', Validators.required],
  });

  protected ezBeadas: Partial<IpbBeadas> = {
    beadoazonosito: '',
    beadottcucc: '',
    beadasdatuma: new Date(),
    feladat: '',
    ertekelnikell: 0,
    ertekelt: 0,
    ertekeltek: 0,
  };

  protected beadasletrehozasa(): void {
    this.toltesfolymatban = true;
    this.ezBeadas.beadottcucc = this.beadashelye.value.ghl + '';
    this.ezBeadas.beadoazonosito = this.ezFelhasznalo?.azonosito + '';
    this.ezBeadas.feladat = this.ezFeladat?.gid + '';
    this.ezBeadas.beadasdatuma = new Date();
    // eslint-disable-next-line @typescript-eslint/no-non-null-asserted-optional-chain
    if (this.ezFeladat?.beadashi! < this.ezBeadas.beadasdatuma) {
      this.ezBeadas.ertekelnikell = this.ezFeladat!.kesvebeadvaertekelni!;
    } else {
      this.ezBeadas.ertekelnikell = this.ezFeladat!.ertekelnikell!;
    }
    if (this.ezBeadas.beadottcucc === '') {
      this._snackBar.open(
        'Csak egy tanács: üresen nem adunk be feladatot!',
        'Értettem',
      );
      this.toltesfolymatban = false;
      return;
    }
    this._dataService.ujBeadas(this.ezBeadas).then(() => {
      this._snackBar.open('Sikeres feladatbeadás!', 'Értettem');
      this._router.navigateByUrl('/attekinto', { replaceUrl: true });
    });
  }
}
