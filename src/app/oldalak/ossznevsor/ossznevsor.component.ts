import { Component } from '@angular/core';
import { MatTabsModule } from '@angular/material/tabs';
import { MatList, MatListItem, MatDivider } from '@angular/material/list';
import { DataService } from '../../kozos/service/data/data.service';
import { Felhasznalo } from '../../kozos/adatszerkezetek/data';
import { MatIcon } from '@angular/material/icon';

@Component({
  selector: 'app-ossznevsor',
  imports: [
    MatTabsModule,
    MatList,
    MatListItem,
    MatDivider,
    MatIcon
  ],
  templateUrl: './ossznevsor.component.html',
  styleUrl: './ossznevsor.component.scss'
})
export class OssznevsorComponent {
  constructor(private dser: DataService){}

  protected oktatok: Felhasznalo[] = []
  protected hallgatok: Felhasznalo[] = []
  
  private email = "";

  async ngOnInit(){
    this.oktatok = await this.dser.oktatokLekerese()
    this.hallgatok = await this.dser.hallgatokLekerese()
  }

  torolje(azonosito?: string){
    if (/^[h]\d{6}$/.test(azonosito!)) {
      console.log("Hallgató, h-s");
      this.email = azonosito + "@stud.u-szeged.hu";
    } else {
      console.error("Oktato, infes");
      this.email = azonosito + "@inf.u-szeged.hu";
    }
    //this.dser.felhasznaloTorles(azonosito, this.email)
  }
}
