import { inject, Injectable } from '@angular/core';
import { Feladat, Felhasznalo, Kurzus } from '../../adatszerkezetek/data';
import { Observable, BehaviorSubject } from 'rxjs';
import { DataService } from '../data/data.service';

@Injectable({
  providedIn: 'root'
})

export class TarolosService {

  //dser = inject(DataService);
  /*felhasznalonev: String | undefined;*/
  //szerep: String | undefined;
  /*kurzuskod: string | undefined;
  kurzusnev: string | undefined;
  feladatId: String | undefined;
  
  aktualisKurzus!: Kurzus*/

  private _felhasznalo = new BehaviorSubject<Felhasznalo | undefined>(undefined);
  private _aktualisKurzus = new BehaviorSubject<Kurzus | undefined>(undefined);
  private _aktualisFeladat = new BehaviorSubject<Feladat | undefined>(undefined);

  // 2. Publikusan csak Observable-ként tesszük elérhetővé (így kívülről nem módosítható közvetlenül)
  readonly felhasznalo$: Observable<Felhasznalo | undefined> = this._felhasznalo.asObservable();
  readonly aktualisKurzus$: Observable<Kurzus | undefined> = this._aktualisKurzus.asObservable();
  readonly aktualisFeladat$: Observable<Feladat | undefined> = this._aktualisFeladat.asObservable();

  // 3. Setter metódus az adatok frissítéséhez
  setFelhasznalo(felhasznalo: Felhasznalo): void {
    this._felhasznalo.next(felhasznalo);
  }

  setAktualisKurzus(kurzus: Kurzus): void {
    this._aktualisKurzus.next(kurzus);
  }

  setAktualisFeladat(feladat: Feladat): void {
    this._aktualisFeladat.next(feladat);
  }
}
