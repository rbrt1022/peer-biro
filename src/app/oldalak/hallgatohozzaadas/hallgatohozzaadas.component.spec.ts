import { ComponentFixture, TestBed } from '@angular/core/testing';

import { HallgatohozzaadasComponent } from './hallgatohozzaadas.component';

describe('HallgatohozzaadasComponent', () => {
  let component: HallgatohozzaadasComponent;
  let fixture: ComponentFixture<HallgatohozzaadasComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [HallgatohozzaadasComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(HallgatohozzaadasComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
