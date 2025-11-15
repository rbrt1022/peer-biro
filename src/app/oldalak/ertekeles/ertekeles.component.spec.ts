import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ErtekelesComponent } from './ertekeles.component';

describe('ErtekelesComponent', () => {
  let component: ErtekelesComponent;
  let fixture: ComponentFixture<ErtekelesComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ErtekelesComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ErtekelesComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
