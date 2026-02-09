import { Timestamp } from "firebase/firestore";

export interface Felhasznalo {
    azonosito: string | undefined;
    neptunkod: string;
    szerep: 'hallgato' | 'oktato' | 'admin' | 'torolt';
}

export interface Kurzus {
    kurzuskod: string;
    nev: string;
    oktatok: string[]; //inf-es azonosítók
    hallgatok: string[]; //Neptunkód
}

export interface Feladat {
    gid: string;
    nev: string;
    beadashi: Date;
    utolagosbeadashi: Date;
    ertekeleshi: Date;
    ertekelnikell: number;
    kesvebeadvaertekelni: number; 
    szempontok: string[]; //Szempont
    kurzuskod: string;
    lathato: boolean;
}

export interface Szempont {
    cim: string;
    maxpont: number;
    reszpont: number;
    indoklas: string;
    info: string;
}

export interface Beadas {
    gid: string
    beadoazonosito: string; //h-s azonosító
    beadottcucc: string;
    beadasdatuma: Date;
    feladat: string; //Feladat.gid
    ertekelnikell: number; //ennyi hallgatót kell értékeljen
    ertekelt: number; //ennyi hallgatót értékelt
    ertekelve: number; //ennyi értékelést kapott
    statusz: 'beadasravar' | 'masertekelese' | 'ertekeltmast';
}

export interface Ertekeles {
    ki: string; //NEPTUN
    mit: string; //beadas.gid
    szempontok: Record<string, number>; //Szempont.cim, pontszám
}

