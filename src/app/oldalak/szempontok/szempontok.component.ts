import {
  Component,
  inject,
  ViewChild,
  ElementRef,
  OnInit,
} from '@angular/core';
import {
  IpbFeladat,
  IpbSzempont,
  IpbFelhasznalo,
} from '../../kozos/adatszerkezetek/data';
import { TarolosService } from '../../kozos/service/tarolos/tarolos.service';
import { DataService } from '../../kozos/service/data/data.service';
import { Router } from '@angular/router';
import { MatCard, MatCardHeader, MatCardContent } from '@angular/material/card';
import { MatExpansionModule } from '@angular/material/expansion';
import { MatInputModule } from '@angular/material/input';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatButtonModule } from '@angular/material/button';
import {
  AbstractControl,
  FormBuilder,
  ReactiveFormsModule,
  ValidationErrors,
  ValidatorFn,
  Validators,
} from '@angular/forms';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';
import { MatIcon } from '@angular/material/icon';
import { firstValueFrom } from 'rxjs';

@Component({
  selector: 'app-szempontok',
  imports: [
    MatCard,
    MatCardHeader,
    MatCardContent,
    MatExpansionModule,
    MatFormFieldModule,
    MatInputModule,
    MatButtonModule,
    ReactiveFormsModule,
    MatSnackBarModule,
    MatIcon,
  ],
  templateUrl: './szempontok.component.html',
  styleUrl: './szempontok.component.scss',
})
export class SzempontokComponent implements OnInit {
  protected ezFeladat: IpbFeladat | undefined;
  protected ezFeladatUj: IpbFeladat | undefined;
  protected ezFelhasznalo: IpbFelhasznalo | undefined;
  protected szempontok: IpbSzempont[] | undefined;

  protected szerkmod: boolean = false;
  protected aktualIdx: number = 0;

  @ViewChild('idenavigalok') protected idenavigalok!: ElementRef;

  private readonly _tarolosService: TarolosService = inject(TarolosService);
  private readonly _dataService: DataService = inject(DataService);
  private readonly _router: Router = inject(Router);
  private readonly _snackBar: MatSnackBar = inject(MatSnackBar);

  async ngOnInit(): Promise<void> {
    this.ezFeladat = await firstValueFrom(
      this._tarolosService.aktualisFeladat$,
    );
    this.ezFeladatUj = this.ezFeladat;
    this.ezFelhasznalo = await firstValueFrom(
      this._tarolosService.felhasznalo$,
    );
    this.szempontok = this.ezFeladat?.szempontok;
  }

  private _fb = inject(FormBuilder);
  protected ujSzempontForm = this._fb.group(
    {
      szNev: ['', Validators.required],
      szMaxPont: ['', [Validators.required, Validators.min(0)]],
      szReszPont: ['', [Validators.required, Validators.min(0.01)]],
      szInfo: ['', Validators.required],
    },
    { validators: this.pontlepesValidator() },
  );

  private pontlepesValidator(): ValidatorFn {
    return (control: AbstractControl): ValidationErrors | null => {
      const maxpont: number = Number(control.get('szMaxPont')?.value);
      const reszpont: number = Number(control.get('szReszPont')?.value);
      if (
        !Number.isFinite(maxpont) ||
        !Number.isFinite(reszpont) ||
        maxpont < 0 ||
        reszpont <= 0
      ) {
        return null;
      }
      const lepesek: number = maxpont / reszpont;
      return Math.abs(lepesek - Math.round(lepesek)) < 1e-9
        ? null
        : { ervenytelenPontlepes: true };
    };
  }

  protected szempontFelvetel(): void {
    if (this.ujSzempontForm.invalid) {
      this.ujSzempontForm.markAllAsTouched();
      return;
    }
    const egySzempont: IpbSzempont = {
      cim: '',
      maxpont: 0,
      reszpont: 0,
      info: '',
    };
    egySzempont.cim = this.ujSzempontForm.value.szNev + '';
    egySzempont.maxpont = parseFloat(this.ujSzempontForm.value.szMaxPont + '');
    egySzempont.reszpont = parseFloat(
      this.ujSzempontForm.value.szReszPont + '',
    );
    egySzempont.info = this.ujSzempontForm.value.szInfo + '';

    this.szempontok!.push(egySzempont!);
    this._snackBar.open('Szempont felvéve', 'Zsííííír!');
    this.ujSzempontForm.reset();
  }

  protected szempontMentese(): void {
    this.ezFeladatUj!.szempontok = this.szempontok!;

    this._dataService
      .feladatModositas(this.ezFeladat!, this.ezFeladatUj!)
      .then(() => {
        this._router.navigateByUrl('/attekinto', { replaceUrl: true });
      });
  }

  protected szempontTorles(index: number): void {
    this.szempontok!.splice(index, 1);
  }

  protected szempontSzerkesztes(index: number): void {
    this.szerkmod = true;

    this.aktualIdx = index;
    this.ujSzempontForm.setValue({
      szNev: this.szempontok![index].cim,
      szMaxPont: this.szempontok![index].maxpont + '',
      szReszPont: this.szempontok![index].reszpont + '',
      szInfo: this.szempontok![index].info,
    });
    this.idenavigalok.nativeElement.scrollIntoView({
      behavior: 'smooth',
      block: 'start',
    });
  }

  protected szempontModositasa(index: number): void {
    if (this.ujSzempontForm.invalid) {
      this.ujSzempontForm.markAllAsTouched();
      return;
    }
    this.szerkmod = false;
    this.szempontok![index].cim = this.ujSzempontForm.value.szNev + '';
    this.szempontok![index].maxpont = parseFloat(
      this.ujSzempontForm.value.szMaxPont + '',
    );
    this.szempontok![index].reszpont = parseFloat(
      this.ujSzempontForm.value.szReszPont + '',
    );
    this.szempontok![index].info = this.ujSzempontForm.value.szInfo!;
    this._snackBar.open('Szempont módosítva', 'Zsííííír!');
    this.ujSzempontForm.reset();
  }

  protected megsemSzerkeszt(): void {
    this.szerkmod = false;
    this.ujSzempontForm.reset();
  }
}
