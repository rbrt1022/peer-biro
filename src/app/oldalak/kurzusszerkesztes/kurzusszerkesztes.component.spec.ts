import { ComponentFixture, TestBed } from '@angular/core/testing';

import { KurzusszerkesztesComponent } from './kurzusszerkesztes.component';

describe('KurzusszerkesztesComponent', () => {
  let component: KurzusszerkesztesComponent;
  let fixture: ComponentFixture<KurzusszerkesztesComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [KurzusszerkesztesComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(KurzusszerkesztesComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
