import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SzempontokComponent } from './szempontok.component';

describe('SzempontokComponent', () => {
  let component: SzempontokComponent;
  let fixture: ComponentFixture<SzempontokComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [SzempontokComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(SzempontokComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
