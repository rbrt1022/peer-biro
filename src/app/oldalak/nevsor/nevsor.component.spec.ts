import { ComponentFixture, TestBed } from '@angular/core/testing';

import { NevsorComponent } from './nevsor.component';

describe('NevsorComponent', () => {
  let component: NevsorComponent;
  let fixture: ComponentFixture<NevsorComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [NevsorComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(NevsorComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
