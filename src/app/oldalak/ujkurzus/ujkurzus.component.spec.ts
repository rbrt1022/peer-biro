import { ComponentFixture, TestBed } from '@angular/core/testing';

import { UjkurzusComponent } from './ujkurzus.component';

describe('UjkurzusComponent', () => {
  let component: UjkurzusComponent;
  let fixture: ComponentFixture<UjkurzusComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [UjkurzusComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(UjkurzusComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
