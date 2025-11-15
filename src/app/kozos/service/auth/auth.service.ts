import { Injectable, inject } from '@angular/core';
import { Auth, createUserWithEmailAndPassword, signInWithEmailAndPassword, signOut, UserCredential, authState, User } from '@angular/fire/auth';
import { Felhasznalo } from '../../adatszerkezetek/data';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private bejelentkezettFelhasznalo: Observable<User | null>; //User az firebase-es user, nálam nem létezik
  private fhn: string | undefined
  private auth = inject(Auth);
  constructor(){
    this.bejelentkezettFelhasznalo = authState(this.auth);
    this.kiVagyTe().subscribe(fh => {
      console.log('Bejelentkezett azonosító (authService):', fh?.email);
      //return fh?.email?.split('@')[0]
      this.fhn = fh?.email?.split('@')[0]
    });
  }
  
  

  regisztralj(email: string, password: string): Promise<UserCredential> {
    return createUserWithEmailAndPassword(this.auth, email, password);
  }

  bejelentkezzel(email: string, password: string): Promise<UserCredential> {
    return signInWithEmailAndPassword(this.auth, email, password);
  }

  
  kijelentkez(): Promise<void> {
    localStorage.setItem('bejelentkezve', 'false');
    return signOut(this.auth).then(() => {
      window.location.href = "/bejelentkezes";
    });
  }
  
  kiVagyTe(): Observable<User | null> {
    return this.bejelentkezettFelhasznalo;
  }
  
  frissitBejelentkezesiStatus(bejelentkezveE: boolean): void {
    localStorage.setItem('bejelentkezve', bejelentkezveE ? 'true' : 'false');
  }

  /*azonosito!: string | undefined;

  fhlekeres(): string | undefined
  {
    authState(this.auth).subscribe(fh => {
    if (fh) {
      console.log("Felhasználó:", fh.email);
      this.azonosito = fh.email?.split('@')[0];
      console.log(this.azonosito)
      return this.azonosito
    } else {
      console.log("Nincs bejelentkezve");
      return undefined
    }
    }).then{;
    //console.log("Azonosítás van: "+this.azonosito)
    
  }*/

  fhnevlekeres(): string | undefined{
    //console.log(this.bejelentkezettFelhasznalo);
    //return this.bejelentkezettFelhasznalo;
    console.log(this.fhn);
    
    return this.fhn

  }
}
