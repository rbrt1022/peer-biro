import { Component, inject } from '@angular/core';
import { MatSelectModule } from '@angular/material/select';
import { MatInputModule } from '@angular/material/input';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatButtonModule } from '@angular/material/button';
import { Router } from '@angular/router';
import {
  FormsModule,
  FormBuilder,
  Validators,
  ReactiveFormsModule,
} from '@angular/forms';
import { AuthService } from '../../kozos/service/auth/auth.service';

@Component({
  selector: 'app-bejelentkezes',
  imports: [
    MatFormFieldModule,
    MatInputModule,
    MatSelectModule,
    MatButtonModule,
    FormsModule,
    ReactiveFormsModule,
  ],
  templateUrl: './bejelentkezes.component.html',
  styleUrl: './bejelentkezes.component.scss',
})
export class BejelentkezesComponent {
  protected bejHiba: string = '';
  private _router: Router = inject(Router);
  private _authService: AuthService = inject(AuthService);

  private fb = inject(FormBuilder);

  protected bejForm = this.fb.group({
    azonosito: ['', [Validators.required]],
    jelszo: ['', [Validators.required, Validators.minLength(6)]],
  });

  private _email: string = '';

  protected regisztralashoz(): void {
    this._router.navigateByUrl('/regisztracio');
  }

  protected bejelentkezes(): void {
    const a: string = this.bejForm.value.azonosito + '';
    const j: string = this.bejForm.value.jelszo + '';

    if (/^[h]\d{6}$/.test(a!)) {
      this._email = a + '@stud.u-szeged.hu';
    } else {
      this._email = a + '@inf.u-szeged.hu';
    }

    this._authService
      .bejelentkezzel(String(this._email), String(j))
      .then(() => {
        this._authService.frissitBejelentkezesiStatus(true);
        window.location.href = '/kurzusok';
      })
      .catch((error) => {
        switch (error.code) {
          default:
            this.bejHiba = 'Nem sikerült a bejelentkezés.';
        }
      });
  }
}
