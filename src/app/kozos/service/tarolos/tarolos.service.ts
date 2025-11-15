import { Injectable } from '@angular/core';
import { Kurzus } from '../../adatszerkezetek/data';

@Injectable({
  providedIn: 'root'
})

export class TarolosService {
  felhasznalonev: String | undefined;
  szerep: String | undefined;
  kurzuskod: string | undefined;
  kurzusnev: string | undefined;
  feladatId: String | undefined;
  
  aktualisKurzus!: Kurzus
}
