import { TestBed } from '@angular/core/testing';
import { CanActivateFn } from '@angular/router';

import { felhasznaloGuard } from './felhasznalo.guard';

describe('felhasznaloGuard', () => {
  const executeGuard: CanActivateFn = (...guardParameters) => 
      TestBed.runInInjectionContext(() => felhasznaloGuard(...guardParameters));

  beforeEach(() => {
    TestBed.configureTestingModule({});
  });

  it('should be created', () => {
    expect(executeGuard).toBeTruthy();
  });
});
