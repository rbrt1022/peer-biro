import { ComponentFixture, TestBed } from '@angular/core/testing';

import { UjszempontComponent } from './ujszempont.component';

describe('UjszempontComponent', () => {
  let component: UjszempontComponent;
  let fixture: ComponentFixture<UjszempontComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [UjszempontComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(UjszempontComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
