import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AttekintoComponent } from './attekinto.component';

describe('AttekintoComponent', () => {
  let component: AttekintoComponent;
  let fixture: ComponentFixture<AttekintoComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AttekintoComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(AttekintoComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
