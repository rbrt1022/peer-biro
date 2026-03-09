import { ApplicationConfig, provideZoneChangeDetection } from '@angular/core';
import { provideRouter } from '@angular/router';

import { routes } from './app.routes';
import { initializeApp, provideFirebaseApp } from '@angular/fire/app';
import { getAuth, provideAuth } from '@angular/fire/auth';
import { getFirestore, provideFirestore } from '@angular/fire/firestore';

export const appConfig: ApplicationConfig = {
  providers: [
    provideZoneChangeDetection({ eventCoalescing: true }),
    provideRouter(routes),
    provideFirebaseApp(() =>
      initializeApp({
        projectId: 'peer-biro',
        appId: '1:499459379409:web:ce2a08c1e3c620f22335f0',
        storageBucket: 'peer-biro.firebasestorage.app',
        apiKey: 'AIzaSyCZTikjoJkEt3PEDrmvcxvsCsv6oMC7Zx0',
        authDomain: 'peer-biro.firebaseapp.com',
        messagingSenderId: '499459379409',
      }),
    ),
    provideAuth(() => getAuth()),
    provideFirestore(() => getFirestore()),
  ],
};
