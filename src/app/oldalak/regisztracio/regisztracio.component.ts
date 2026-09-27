import { Component, inject } from '@angular/core';
import { MatSelectModule } from '@angular/material/select';
import { MatInputModule } from '@angular/material/input';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatDividerModule } from '@angular/material/divider';
import { MatButtonModule } from '@angular/material/button';
import { AuthService } from '../../kozos/service/auth/auth.service';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { DataService } from '../../kozos/service/data/data.service';
import { IpbFelhasznalo } from '../../kozos/adatszerkezetek/data';

@Component({
  selector: 'app-regisztracio',
  imports: [
    MatFormFieldModule,
    MatInputModule,
    MatSelectModule,
    MatDividerModule,
    MatButtonModule,
    ReactiveFormsModule,
    RouterLink,
  ],
  standalone: true,
  templateUrl: './regisztracio.component.html',
})
export class RegisztracioComponent {
  private readonly _authService: AuthService = inject(AuthService);
  private readonly _dataService: DataService = inject(DataService);

  private fb = inject(FormBuilder);

  private _email = '';
  private _szerep: 'hallgato' | 'oktato' | 'admin' | 'torolt' | undefined =
    'hallgato';

  protected regForm = this.fb.group({
    azonosito: ['', [Validators.required]],
    neptun: [
      '',
      [Validators.required, Validators.minLength(6), Validators.maxLength(6)],
    ],
    jelszo: ['', [Validators.required, Validators.minLength(6)]],
    jelszoUjra: ['', Validators.required],
  });

  protected async onRegister(): Promise<void> {
    let azonosito: string = this.regForm.controls.azonosito.value ?? '';
    if (/^h\d{6}$/i.test(azonosito)) {
      azonosito = azonosito.toLowerCase();
      this.regForm.controls.azonosito.setValue(azonosito);
      this._email = azonosito + '@stud.u-szeged.hu';
      this._szerep = 'hallgato';
    } else {
      this._email = azonosito + '@inf.u-szeged.hu';
      this._szerep = 'oktato';
    }

    try {
      if (this.regForm.value.jelszo !== this.regForm.value.jelszoUjra) {
        return;
      }

      if (this.regForm.invalid) {
        return;
      }

      await this._authService.regisztralj(
        this._email,
        this.regForm.value.jelszo + '',
      );

      const userData: Partial<IpbFelhasznalo> = {
        azonosito,
        szerep: this._szerep,
        neptunkod: this.regForm.value.neptun + '',
      };

      await this._dataService.ujFelhasznalo(userData);
      localStorage.setItem('bejelentkezve', 'true');
      window.location.href = '/kurzusok';
    } catch (err) {
      // eslint-disable-next-line no-console
      console.error('Hiba regisztrációnál:', err);
    }
  }
}
