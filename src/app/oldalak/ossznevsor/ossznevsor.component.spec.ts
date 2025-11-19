import { ComponentFixture, TestBed } from '@angular/core/testing';

import { OssznevsorComponent } from './ossznevsor.component';

describe('OssznevsorComponent', () => {
  let component: OssznevsorComponent;
  let fixture: ComponentFixture<OssznevsorComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [OssznevsorComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(OssznevsorComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
