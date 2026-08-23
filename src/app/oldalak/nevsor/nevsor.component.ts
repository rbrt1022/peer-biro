import { Component, signal, OnInit, inject } from '@angular/core';
import { TarolosService } from '../../kozos/service/tarolos/tarolos.service';
import { Router } from '@angular/router';
import { IpbKurzus } from '../../kozos/adatszerkezetek/data';
import { firstValueFrom } from 'rxjs';
import { MatExpansionModule } from '@angular/material/expansion';
import { MatIconModule } from '@angular/material/icon';

@Component({
  selector: 'app-nevsor',
  imports: [MatExpansionModule, MatIconModule],
  templateUrl: './nevsor.component.html',
  styleUrl: './nevsor.component.scss',
})
export class NevsorComponent implements OnInit {
  private readonly _tarolosService: TarolosService = inject(TarolosService);
  private readonly _router: Router = inject(Router);
  protected ezKurzus!: IpbKurzus | undefined;

  async ngOnInit(): Promise<void> {
    this.ezKurzus = await firstValueFrom(this._tarolosService.aktualisKurzus$);
  }

  protected readonly panelOpenStateOktatok = signal(false);
  protected readonly panelOpenStateHallgatok = signal(true);

  protected hallgatoHozzaadasra(): void {
    this._router.navigateByUrl('/hallgatohozzaadas');
  }
}
