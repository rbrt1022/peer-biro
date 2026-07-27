import { Injectable, inject } from '@angular/core';
import {
  Firestore,
  collection,
  addDoc,
  doc,
  setDoc,
  query,
  where,
  getDocs,
  deleteDoc,
  updateDoc,
  writeBatch,
  increment,
} from '@angular/fire/firestore';
import {
  Beadas,
  Ertekeles,
  ErtekeltBeadas,
  Feladat,
  Felhasznalo,
  Kurzus,
} from '../../adatszerkezetek/data';
import { TarolosService } from '../tarolos/tarolos.service';

@Injectable({
  providedIn: 'root',
})
export class DataService {
  private firestore: Firestore = inject(Firestore);
  private tser: TarolosService = inject(TarolosService);

  felh: Felhasznalo = {
    azonosito: '',
    neptunkod: '',
    szerep: 'hallgato',
  };

  fhjog: 'admin' | 'oktato' | 'hallgato' = 'hallgato';

  async ujFelhasznalo(data: any) {
    try {
      const col = collection(this.firestore, 'Felhasznalo');
      const docRef = await addDoc(col, data);
      console.log('Felhasználó mentve, ID:', docRef.id);
    } catch (e) {
      console.error('Hiba adatfeltöltéskor:', e);
    }
  }

  async ujKurzus(data: any) {
    try {
      const col = collection(this.firestore, 'Kurzus');
      const docRef = await addDoc(col, data);
      console.log('Kurzus mentve, ID:', docRef.id);
    } catch (e) {
      console.error('Hiba adatfeltöltéskor:', e);
    }
  }

  async ujFeladat(data: any) {
    try {
      // kollekció referencia
      const colRef = collection(this.firestore, 'Feladat');

      // üres dokumentum referencia automatikus ID-vel
      const docRef = doc(colRef);

      data.gid = docRef.id; // itt kapod az ID-t

      const adat = {
        //gid: docRef.id, // itt kapod az ID-t
        ...data,
      };
      console.log(adat);
      await setDoc(docRef, adat);

      console.log('Feladat mentve, ID:', docRef.id);
    } catch (e) {
      console.error('Hiba adatfeltöltéskor:', e);
    }
  }

  async ujErtekeles(data: any) {
    try {
      const batch = writeBatch(this.firestore);

      const ertekelesRef = collection(this.firestore, 'Ertekeles');

      const ertekelesDocRef = doc(ertekelesRef);

      //Értékelés létrehozása
      batch.set(ertekelesDocRef, { gid: ertekelesDocRef.id, ...data });

      //Értékelőnél mező értékének növelése.
      const snap = await getDocs(
        query(
          collection(this.firestore, 'Beadas'),
          where('beadoazonosito', '==', data.ki),
        ),
      );

      if (!snap.empty) {
        batch.update(snap.docs[0].ref, { ertekelt: increment(1) });
      }

      //Értékelt hallgatónál mező értékének növelése.
      const ertekeltBeadasdocRef = doc(this.firestore, 'Beadas', data.mit);

      batch.update(ertekeltBeadasdocRef, {
        ertekeltek: increment(1),
      });

      await batch.commit();
    } catch (e) {
      console.error('Hiba adatfeltöltéskor:', e);
    }
  }

  async ertekelesTorles(ki: string, mit: string) {
    try {
      console.log(ki, mit);

      const batch = writeBatch(this.firestore);

      //Értékelőnél mező értékének csökkentése.
      const snap = await getDocs(
        query(
          collection(this.firestore, 'Beadas'),
          where('beadoazonosito', '==', ki),
        ),
      );

      if (!snap.empty) {
        batch.update(snap.docs[0].ref, { ertekelt: increment(-1) });
      }

      //Értékelt hallgatónál mező értékének csökkentése.
      const ertekeltBeadasdocRef = doc(this.firestore, 'Beadas', mit);

      batch.update(ertekeltBeadasdocRef, {
        ertekeltek: increment(-1),
      });

      // 1. Megkeressük a törlendő dokumentumot a paraméterek alapján
      const ertekelesCol = collection(this.firestore, 'Ertekeles');
      const q = query(
        ertekelesCol,
        where('ki', '==', ki),
        where('mit', '==', mit),
      );

      const querySnapshot = await getDocs(q);
      console.log(querySnapshot);

      // Ha nincs találat, nincs mit törölni
      if (querySnapshot.empty) {
        console.warn('Nem találtam ilyen értékelést, nincs mit törölni!');
        return;
      }

      // 2. Kinyerjük a megtalált dokumentum ID-ját
      const torlendoDocId = querySnapshot.docs[0].id;

      // 3. Létrehozzuk a referenciát és töröljük a dokumentumot
      const torlendoRef = doc(this.firestore, 'Ertekeles', torlendoDocId);
      batch.delete(torlendoRef);

      await batch.commit();
    } catch (e) {
      console.error('Hiba adatfeltöltéskor:', e);
    }
  }

  async ErtekelesBefejezese(data: any) {
    try {
      // 1. Hivatkozás a gyűjteményre
      const colRef = collection(this.firestore, 'Ertekeles');

      // 2. Lekérdezés összeállítása a 'ki' és 'mit' mezők alapján
      const q = query(
        colRef,
        where('ki', '==', data.ki),
        where('mit', '==', data.mit),
      );

      // 3. A lekérdezés futtatása
      const querySnapshot = await getDocs(q);

      // 4. Ellenőrizzük, hogy találtunk-e ilyen értékelést
      if (querySnapshot.empty) {
        console.warn(
          'Nem található értékelés a megadott "ki" és "mit" adatokkal:',
          data.ki,
          data.mit,
        );
        return;
      }

      // 5. Mivel a ki-mit páros egyedi, kivesszük az első találatot (Snapshot-ot)
      const megtalaltDoc = querySnapshot.docs[0];

      // 6. A megtalált dokumentum ID-ja alapján létrehozzuk a pontos dokumentum hivatkozást
      const docRef = doc(this.firestore, 'Ertekeles', megtalaltDoc.id);

      // 7. Frissítjük a dokumentumot az új adatokkal (pl. a beírt szempontokkal és pontokkal)
      await updateDoc(docRef, data);

      console.log(
        'Értékelés sikeresen frissítve! Dokumentum ID:',
        megtalaltDoc.id,
      );
    } catch (e) {
      console.error('Hiba az értékelés keresése vagy frissítése során:', e);
    }
  }

  async ujBeadas(data: any) {
    try {
      // kollekció referencia
      const colRef = collection(this.firestore, 'Beadas');

      // üres dokumentum referencia automatikus ID-vel
      const docRef = doc(colRef);

      const adat = {
        gid: docRef.id, // itt kapod az ID-t
        ...data,
      };
      console.log(adat);
      await setDoc(docRef, adat);

      console.log('Beadás mentve, ID:', docRef.id);
    } catch (e) {
      console.error('Hiba adatfeltöltéskor:', e);
    }
  }

  async lekerFelhasznaloSzerep(azonosito: string) {
    const colRef = collection(this.firestore, 'Felhasznalo');
    const q = query(colRef, where('azonosito', '==', azonosito));

    const snapshot = await getDocs(q);

    const fh: any[] = [];
    snapshot.forEach((doc) => {
      fh.push({ id: doc.id, ...doc.data() });
    });
    //console.log("Felhasznalonev:", fh[0].azonosito);
    try {
      this.felh.azonosito = fh[0].azonosito;
      this.felh.neptunkod = fh[0].neptunkod;
      this.felh.szerep = fh[0].szerep;
      console.log('Ő az: ' + this.felh.szerep);
      return this.felh.szerep;
    } catch (e) {
      console.log('Semmi');
      return 'torolt';
    }
  }

  async lekerFelhasznalo(azonosito: string) {
    const colRef = collection(this.firestore, 'Felhasznalo');
    const q = query(colRef, where('azonosito', '==', azonosito));

    const snapshot = await getDocs(q);

    const fh: any[] = [];
    snapshot.forEach((doc) => {
      fh.push({ id: doc.id, ...doc.data() });
    });
    this.tser.setFelhasznalo(fh[0]);
  }

  async lekerKurzusok(azonosito: string, szerep: string) {
    let q;
    console.log('Kurzuslekérésnél az azonosító: ' + azonosito);
    console.log('Kurzuslekérésnél a szerep: ' + szerep);
    const colRef = collection(this.firestore, 'Kurzus');
    if (szerep != 'admin') {
      szerep += 'k';
      q = query(colRef, where(szerep, 'array-contains', azonosito));
      console.log('Nem admin');
    } else {
      q = query(colRef);
      console.log('Admin vagyok!');
    }

    const snapshot = await getDocs(q);

    const k: any[] = [];
    snapshot.forEach((doc) => {
      k.push({ id: doc.id, ...doc.data() });
      console.log(doc.id);
    });
    console.log(k);

    return k;
  }

  async lekerFeladatok(kurzuskod: string, hallgatoE: boolean = false) {
    let q;
    //console.log("Kurzuslekérésnél az azonosító: "+this.tser.felhasznalo$)
    //console.log("Kurzuslekérésnél a szerep: "+this.tser.szerep$)
    const colRef = collection(this.firestore, 'Feladat');

    if (!hallgatoE) {
      q = query(colRef, where('kurzuskod', '==', kurzuskod));
    } else {
      q = query(
        colRef,
        where('kurzuskod', '==', kurzuskod),
        where('lathato', '==', true),
      );
    }

    const snapshot = await getDocs(q);

    const k: any[] = [];
    snapshot.forEach((doc) => {
      k.push({ id: doc.id, ...doc.data() });
      console.log(doc.id);
    });

    return k;
  }

  //Fogunk, lekérdezünk egy célzott kurzust, s annak adjuk vissza az id-t
  //(jelenleg nincs használva, bármikor jól jöhet)
  async lekerEgyKurzusID(kurzuskod: string): Promise<string> {
    const colRef = collection(this.firestore, 'Kurzus');
    let q = query(colRef, where('kurzuskod', '==', kurzuskod));
    const snapshot = await getDocs(q);
    const k: any[] = [];
    snapshot.forEach((doc) => {
      //k.push({ id: doc.id});
      k.push(doc.id);
      console.log(doc.id);
    });
    console.log(k);
    console.log(k[0] + 'Térjél vissza');
    return k[0];
  }

  async kurzusTorles(kurzuskod: string) {
    const colRef = collection(this.firestore, 'Kurzus');
    let q = query(colRef, where('kurzuskod', '==', kurzuskod));
    const snapshot = await getDocs(q);
    let k: any[] = [];
    let egyID: string;
    snapshot.forEach((doc) => {
      k.push(doc.id);
    });
    egyID = k[0];

    console.log(egyID + 'Kurzus törlésre kész!');
    const docRef = doc(this.firestore, `Kurzus/${egyID}`);
    deleteDoc(docRef)
      .then(() => {
        console.log('A dokumentum sikeresen törölve lett!');
      })
      .catch((Error) => {
        console.error('Hiba történt a dokumentum törlésekor: ', Error);
      });
  }

  async feladatTorles(gid: string) {
    console.log(gid + ' Feladat törlésre kész!');
    const docRef = doc(this.firestore, `Feladat/${gid}`);
    deleteDoc(docRef)
      .then(() => {
        console.log('A dokumentum sikeresen törölve lett!');
      })
      .catch((Error) => {
        console.error('Hiba történt a dokumentum törlésekor: ', Error);
      });
  }

  async oktatokLekerese() {
    const colRef = collection(this.firestore, 'Felhasznalo');
    let q = query(colRef, where('szerep', '==', 'oktato'));
    const snapshot = await getDocs(q);
    let k: any[] = [];
    snapshot.forEach((doc) => {
      k.push({ id: doc.id, ...doc.data() });
    });
    return k;
  }

  async hallgatokLekerese() {
    const colRef = collection(this.firestore, 'Felhasznalo');
    let q = query(colRef, where('szerep', '==', 'hallgato'));
    const snapshot = await getDocs(q);
    let k: any[] = [];
    snapshot.forEach((doc) => {
      k.push({ id: doc.id, ...doc.data() });
    });
    return k;
  }

  async felhasznaloTorles(azonosito: string) {
    //Lekérés először - nem ismerjük még a GID-et
    let gid = '';
    const colRef = collection(this.firestore, 'Felhasznalo');
    let q = query(colRef, where('azonosito', '==', azonosito));
    const snapshot = await getDocs(q);

    snapshot.forEach((doc) => {
      gid = doc.id;
    });

    const fhDoc = doc(this.firestore, `Felhasznalo/${gid}`);
    try {
      await deleteDoc(fhDoc);
      console.log('Kamera sikeresen törölve');
    } catch (error) {
      console.error('Hiba történt a kamera törlésekor:', error);
      throw error;
    }
  }

  async kurzusModositas(regiAdatok: Kurzus, ujAdatok: Kurzus) {
    const colRef = collection(this.firestore, 'Kurzus');
    let q = query(colRef, where('kurzuskod', '==', regiAdatok.kurzuskod));
    const snapshot = await getDocs(q);
    let k: any[] = [];
    snapshot.forEach((doc) => {
      k.push(doc.id);
    });
    const egyID = k[0];

    const docRef = doc(this.firestore, `Kurzus/${egyID}`);
    await updateDoc(docRef, {
      nev: ujAdatok.nev,
      kurzuskod: ujAdatok.kurzuskod,
      oktatok: ujAdatok.oktatok,
      hallgatok: ujAdatok.hallgatok,
    });
  }

  async feladatModositas(regiAdatok: Feladat, ujAdatok: Feladat) {
    const docRef = doc(this.firestore, `Feladat/${regiAdatok.gid}`);
    await updateDoc(docRef, {
      nev: ujAdatok.nev,
      beadashi: ujAdatok.beadashi,
      utolagosbeadashi: ujAdatok.utolagosbeadashi,
      ertekeleshi: ujAdatok.ertekeleshi,
      ertekelnikell: ujAdatok.ertekelnikell,
      kesvebeadvaertekelni: ujAdatok.kesvebeadvaertekelni,
      szempontok: ujAdatok.szempontok,
    });
  }

  async feladatLathatosagModositas(adatok: Feladat) {
    const docRef = doc(this.firestore, `Feladat/${adatok.gid}`);
    await updateDoc(docRef, {
      lathato: adatok.lathato,
    });
  }

  async lekerOsszesHallgato(): Promise<string[]> {
    let hallgatok: string[] = [];
    const felhasznalok = await this.hallgatokLekerese();
    felhasznalok.forEach((felhasznalo: Felhasznalo) => {
      if (felhasznalo.szerep === 'hallgato') {
        hallgatok.push(felhasznalo.azonosito!);
      }
    });
    return hallgatok;
  }

  async lekerOsszesOktato(): Promise<string[]> {
    let oktatok: string[] = [];
    const felhasznalok = await this.oktatokLekerese();
    felhasznalok.forEach((felhasznalo: Felhasznalo) => {
      if (felhasznalo.szerep === 'oktato') {
        oktatok.push(felhasznalo.azonosito!);
      }
    });
    return oktatok;
  }

  async lekerBeadasokEgyFeladathoz(azonosito: string): Promise<any[]> {
    const colRef = collection(this.firestore, 'Beadas');
    let q = query(colRef, where('feladat', '==', azonosito));
    const snapshot = await getDocs(q);
    let k: any[] = [];
    snapshot.forEach((doc) => {
      k.push({ id: doc.id, ...doc.data() });
    });
    return k;
  }

  async lekerHallgatoBeadastEgyFeladathoz(
    fazonosito: string,
    hallgato: string,
  ): Promise<any[]> {
    const colRef = collection(this.firestore, 'Beadas');
    let q = query(
      colRef,
      where('feladat', '==', fazonosito),
      where('beadoazonosito', '==', hallgato),
    );
    const snapshot = await getDocs(q);
    let k: any[] = [];
    snapshot.forEach((doc) => {
      k.push({ id: doc.id, ...doc.data() });
    });
    return k;
  }

  async beadasModositas(ujAdatok: Beadas) {
    const docRef = doc(this.firestore, `Beadas/${ujAdatok.gid}`);
    await updateDoc(docRef, {
      beadottcucc: ujAdatok.beadottcucc,
    });
  }

  async lekerErtekelesekBeadasokhoz(azonosito: string): Promise<any[]> {
    const vissza: ErtekeltBeadas[] = [];
    const beadasok: Beadas[] = await this.lekerBeadasokEgyFeladathoz(azonosito);
    const colRef2 = collection(this.firestore, 'Ertekeles');
    for (let index = 0; index < beadasok.length; index++) {
      vissza.push({ beadas: beadasok[index], ertekelesek: [] });
      let q2 = query(colRef2, where('mit', '==', beadasok[index].gid));
      const snapshot = await getDocs(q2);
      snapshot.forEach((doc) => {
        vissza[index].ertekelesek.push(doc.data() as Ertekeles);
      });
    }

    return vissza;
  }

  async lekerErtekelesEgyBeadashoz(feladatAzonosito: string, hallgato: string) {
    const adat = await this.lekerErtekelesekBeadasokhoz(feladatAzonosito);

    if (!adat || adat.length === 0) return null;

    for (let index = 0; index < adat.length; index++) {
      if (adat[index].beadas.beadoazonosito == hallgato) {
        console.log('Megvan a hallgató értékelése: ', adat[index]);

        return adat[index];
      }
    }

    return null;
  }
}
