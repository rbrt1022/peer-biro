import { ComponentFixture, TestBed } from '@angular/core/testing';

import { BeadasComponent } from './beadas.component';

describe('BeadasComponent', () => {
  let component: BeadasComponent;
  let fixture: ComponentFixture<BeadasComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [BeadasComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(BeadasComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
