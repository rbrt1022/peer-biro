import { Injectable } from '@angular/core';
import {
  IpbFeladat,
  IpbFelhasznalo,
  IpbKurzus,
} from '../../adatszerkezetek/data';
import { Observable, BehaviorSubject } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class TarolosService {
  private _felhasznalo = new BehaviorSubject<IpbFelhasznalo | undefined>(
    undefined,
  );
  private _aktualisKurzus = new BehaviorSubject<IpbKurzus | undefined>(
    undefined,
  );
  private _aktualisFeladat = new BehaviorSubject<IpbFeladat | undefined>(
    undefined,
  );

  // 2. Publikusan csak Observable-ként tesszük elérhetővé (így kívülről nem módosítható közvetlenül)
  public readonly felhasznalo$: Observable<IpbFelhasznalo | undefined> =
    this._felhasznalo.asObservable();
  public readonly aktualisKurzus$: Observable<IpbKurzus | undefined> =
    this._aktualisKurzus.asObservable();
  public readonly aktualisFeladat$: Observable<IpbFeladat | undefined> =
    this._aktualisFeladat.asObservable();

  // 3. Setter metódus az adatok frissítéséhez
  public setFelhasznalo(felhasznalo: IpbFelhasznalo): void {
    this._felhasznalo.next(felhasznalo);
  }

  public setAktualisKurzus(kurzus: IpbKurzus): void {
    this._aktualisKurzus.next(kurzus);
  }

  public setAktualisFeladat(feladat: IpbFeladat): void {
    this._aktualisFeladat.next(feladat);
  }
}
