import {ChangeDetectionStrategy, Component} from '@angular/core';
import {MatSelectModule} from '@angular/material/select';
import {MatInputModule} from '@angular/material/input';
import {MatFormFieldModule} from '@angular/material/form-field';
import { MatButtonModule } from '@angular/material/button';
import { Router } from '@angular/router';
import { FormsModule, FormBuilder, Validators, ReactiveFormsModule } from "@angular/forms";
import { AuthService } from '../../kozos/service/auth/auth.service';
import { inject } from '@angular/core';

@Component({
  selector: 'app-bejelentkezes',
  imports: [
    MatFormFieldModule,
    MatInputModule,
    MatSelectModule,
    MatButtonModule,
    FormsModule,
    ReactiveFormsModule
],
  //changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './bejelentkezes.component.html',
  styleUrl: './bejelentkezes.component.scss'
})
export class BejelentkezesComponent {
  bejHiba = ""
  constructor(private rou: Router, private as: AuthService){}

  private fb = inject(FormBuilder);

  bejForm = this.fb.group({
    azonosito: ['', [Validators.required]],
    jelszo: ['', [Validators.required, Validators.minLength(6)]]
  });

  email = "";

  regisztralashoz(){
    this.rou.navigateByUrl("/regisztracio");
  }

  bejelentkezes(){
    //this.tolt=true;
    const a = this.bejForm.value.azonosito + "";
    const j = this.bejForm.value.jelszo + "";

    if (/^[h]\d{6}$/.test(a!)) {
      console.log("Hallgató, h-s");
      this.email = a + "@stud.u-szeged.hu";
    } else {
      console.error("Oktato, infes");
      this.email = a + "@inf.u-szeged.hu";
    }

    this.as.bejelentkezzel(String(this.email),String(j))
    .then(userCredential => {
      this.as.frissitBejelentkezesiStatus(true);
      //localStorage.setItem("fhn",String(this.bejForm.value.azonosito))
      //feladat.component.ts subscribe segít
      window.location.href = "/kurzusok";
    })
    .catch(error => {
      //this.tolt=false;
      console.error('Login error:', error);
      //this.isLoading = false;
      //this.showLoginForm = true;
      
      switch(error.code) {
        default:
          this.bejHiba = 'Nem sikerült a bejelentkezés.';
      }
    });
  }
}
