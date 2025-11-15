import { TestBed } from '@angular/core/testing';

import { TarolosService } from './tarolos.service';

describe('TarolosService', () => {
  let service: TarolosService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(TarolosService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
