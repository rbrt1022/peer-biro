import { ComponentFixture, TestBed } from '@angular/core/testing';

import { UjfeladatComponent } from './ujfeladat.component';

describe('UjfeladatComponent', () => {
  let component: UjfeladatComponent;
  let fixture: ComponentFixture<UjfeladatComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [UjfeladatComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(UjfeladatComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
