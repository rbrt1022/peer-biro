import { Component } from '@angular/core';
import { MatTabsModule } from '@angular/material/tabs';
import { MatList, MatListItem, MatDivider } from '@angular/material/list';
import { DataService } from '../../kozos/service/data/data.service';
import { Felhasznalo } from '../../kozos/adatszerkezetek/data';
import { MatIcon } from '@angular/material/icon';
import { Router } from '@angular/router';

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
  constructor(private dser: DataService, private rou: Router){}

  protected oktatok: Felhasznalo[] = []
  protected hallgatok: Felhasznalo[] = []

  async ngOnInit(){
    this.oktatok = await this.dser.oktatokLekerese()
    this.hallgatok = await this.dser.hallgatokLekerese()
  }

  torolje(azonosito?: string){
    if(confirm("Biztosan törölni szeretnéd "+azonosito+" felhasználót?")){
      if (azonosito) {
        this.dser.felhasznaloTorles(azonosito).then(() => {
          this.rou.navigateByUrl('/ossznevsor')
        })
      }
    }
  }
}
