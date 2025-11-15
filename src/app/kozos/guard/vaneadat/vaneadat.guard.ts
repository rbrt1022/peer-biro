import { CanActivateFn } from '@angular/router';

export const vaneadatGuard: CanActivateFn = (route, state) => {
  return true;
};
