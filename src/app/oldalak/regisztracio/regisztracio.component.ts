import { Component, inject } from '@angular/core';
import { MatSelectModule } from '@angular/material/select';
import { MatInputModule } from '@angular/material/input';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatDividerModule } from '@angular/material/divider';
import { MatButtonModule } from '@angular/material/button';
import { AuthService } from '../../kozos/service/auth/auth.service';
//import { FormBuilder } from '@angular/forms';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { DataService } from '../../kozos/service/data/data.service';
import { Felhasznalo } from '../../kozos/adatszerkezetek/data';

@Component({
  selector: 'app-regisztracio',
  imports: [
    MatFormFieldModule,
    MatInputModule,
    MatSelectModule,
    MatDividerModule,
    MatButtonModule,
    ReactiveFormsModule,
  ],
  standalone: true,
  templateUrl: './regisztracio.component.html',
})
export class RegisztracioComponent {
  constructor(
    private authService: AuthService,
    private rou: Router,
    private ds: DataService,
  ) {}

  private fb = inject(FormBuilder);
  /*private fh: Felhasznalo = {
    azonosito: "",
    szerep: "hallgato",
    neptunkod: ""
  }*/

  email = '';
  szerep = '';

  regForm = this.fb.group({
    azonosito: ['', [Validators.required]],
    neptun: [
      '',
      [Validators.required, Validators.minLength(6), Validators.maxLength(6)],
    ],
    jelszo: ['', [Validators.required, Validators.minLength(6)]],
    jelszoUjra: ['', Validators.required],
  });

  async onRegister() {
    if (/^[h]\d{6}$/.test(this.regForm.value.azonosito!)) {
      console.log('Hallgató, h-s');
      this.email = this.regForm.value.azonosito + '@stud.u-szeged.hu';
      this.szerep = 'hallgato';
    } else {
      console.error('Oktato, infes');
      this.email = this.regForm.value.azonosito + '@inf.u-szeged.hu';
      this.szerep = 'oktato';
    }

    try {
      if (this.regForm.value.jelszo !== this.regForm.value.jelszoUjra) {
        console.error('A két jelszó nem egyezik!');
        return;
      }

      if (this.regForm.invalid) {
        console.error('Form hibás!');
        return;
      }

      console.log(this.email);
      const user = await this.authService.regisztralj(
        this.email,
        this.regForm.value.jelszo + '',
      );
      console.log('Sikeres regisztráció:', user);

      const userData = {
        azonosito: this.regForm.value.azonosito,
        szerep: this.szerep,
        neptunkod: this.regForm.value.neptun,
      };

      await this.ds.ujFelhasznalo(userData);
      localStorage.setItem('bejelentkezve', 'true');
      //localStorage.setItem("fhn",String(this.regForm.value.azonosito))
      window.location.href = '/kurzusok';
    } catch (err) {
      console.error('Hiba regisztrációnál:', err);
    }
  }

  bejelentkezeshez() {
    this.rou.navigateByUrl('/bejelentkezes');
  }
}
