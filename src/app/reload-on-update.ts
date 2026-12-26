import { DOCUMENT, inject } from '@angular/core';
import { SwUpdate } from '@angular/service-worker';
import { filter } from 'rxjs/operators';

/** Checks for a new version when the app is opened or brought back to the front, and reloads once it is downloaded. */
export function reloadOnUpdate(): void {
  const swUpdate = inject(SwUpdate);
  const document = inject(DOCUMENT);

  if (!swUpdate.isEnabled) return;

  const check = () => {
    swUpdate.checkForUpdate().catch(err => console.warn('Update check failed', err));
  };

  swUpdate.versionUpdates
    .pipe(filter(event => event.type === 'VERSION_READY'))
    .subscribe(() => document.location.reload());

  // An installed app can stay open for days, so check again whenever it is reopened
  document.addEventListener('visibilitychange', () => {
    if (document.visibilityState === 'visible') check();
  });

  check();
}
