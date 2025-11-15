import { ComponentFixture, TestBed } from '@angular/core/testing';

import { EgyszempontComponent } from './egyszempont.component';

describe('EgyszempontComponent', () => {
  let component: EgyszempontComponent;
  let fixture: ComponentFixture<EgyszempontComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [EgyszempontComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(EgyszempontComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
