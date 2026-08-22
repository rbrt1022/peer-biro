import { Injectable, inject } from '@angular/core';
import {
  Auth,
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signOut,
  UserCredential,
  authState,
  User,
  deleteUser,
} from '@angular/fire/auth';
import { Observable } from 'rxjs';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';

@Injectable({
  providedIn: 'root',
})
export class AuthService {
  private bejelentkezettFelhasznalo: Observable<User | null>; //User az firebase-es user, nálam nem létezik
  private fhn: string | undefined;
  private auth = inject(Auth);
  constructor() {
    this.bejelentkezettFelhasznalo = authState(this.auth);
    // eslint-disable-next-line no-restricted-syntax
    this.kiVagyTe()
      .pipe(takeUntilDestroyed())
      .subscribe((fh) => {
        this.fhn = fh?.email?.split('@')[0];
      });
  }

  public regisztralj(email: string, password: string): Promise<UserCredential> {
    return createUserWithEmailAndPassword(this.auth, email, password);
  }

  public bejelentkezzel(
    email: string,
    password: string,
  ): Promise<UserCredential> {
    return signInWithEmailAndPassword(this.auth, email, password);
  }

  public kijelentkez(): Promise<void> {
    localStorage.setItem('bejelentkezve', 'false');
    return signOut(this.auth).then(() => {
      window.location.href = '/bejelentkezes';
    });
  }

  public kiVagyTe(): Observable<User | null> {
    return this.bejelentkezettFelhasznalo;
  }

  public frissitBejelentkezesiStatus(bejelentkezveE: boolean): void {
    localStorage.setItem('bejelentkezve', bejelentkezveE ? 'true' : 'false');
  }

  public fhnevlekeres(): string | undefined {
    return this.fhn;
  }

  public fhtorol(fh: User): Promise<void> {
    return deleteUser(fh);
  }
}
