import { ComponentFixture, TestBed } from '@angular/core/testing';

import { EgykurzusComponent } from './egykurzus.component';

describe('EgykurzusComponent', () => {
  let component: EgykurzusComponent;
  let fixture: ComponentFixture<EgykurzusComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [EgykurzusComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(EgykurzusComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
