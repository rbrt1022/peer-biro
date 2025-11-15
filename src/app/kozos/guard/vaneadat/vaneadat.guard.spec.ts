import { TestBed } from '@angular/core/testing';
import { CanActivateFn } from '@angular/router';

import { vaneadatGuard } from './vaneadat.guard';

describe('vaneadatGuard', () => {
  const executeGuard: CanActivateFn = (...guardParameters) => 
      TestBed.runInInjectionContext(() => vaneadatGuard(...guardParameters));

  beforeEach(() => {
    TestBed.configureTestingModule({});
  });

  it('should be created', () => {
    expect(executeGuard).toBeTruthy();
  });
});
