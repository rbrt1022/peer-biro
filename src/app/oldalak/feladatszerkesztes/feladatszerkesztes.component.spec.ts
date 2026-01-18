import { ComponentFixture, TestBed } from '@angular/core/testing';

import { FeladatszerkesztesComponent } from './feladatszerkesztes.component';

describe('FeladatszerkesztesComponent', () => {
  let component: FeladatszerkesztesComponent;
  let fixture: ComponentFixture<FeladatszerkesztesComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [FeladatszerkesztesComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(FeladatszerkesztesComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
