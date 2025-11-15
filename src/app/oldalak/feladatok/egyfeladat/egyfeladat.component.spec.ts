import { ComponentFixture, TestBed } from '@angular/core/testing';

import { EgyfeladatComponent } from './egyfeladat.component';

describe('EgyfeladatComponent', () => {
  let component: EgyfeladatComponent;
  let fixture: ComponentFixture<EgyfeladatComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [EgyfeladatComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(EgyfeladatComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
