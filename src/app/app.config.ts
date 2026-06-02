import {
  ApplicationConfig,
  inject,
  mergeApplicationConfig,
  provideBrowserGlobalErrorListeners,
  provideEnvironmentInitializer,
  provideZonelessChangeDetection,
} from '@angular/core';
import { provideRouter, withComponentInputBinding } from '@angular/router';

import { routes } from './app.routes';
import { provideTheme } from '../themes/provider.theme';
import { MainTheme } from '../themes/main.theme';
import { ServiceTheme } from '../themes/service.theme';


const localConfig: ApplicationConfig = {
  providers: [
    provideZonelessChangeDetection(),
    provideBrowserGlobalErrorListeners(),
    provideRouter(routes, withComponentInputBinding()),
    provideEnvironmentInitializer(() => {
      const $theme = inject(ServiceTheme);

      $theme.set('dark');
    }),
  ],
};

export const appConfig = mergeApplicationConfig(localConfig, provideTheme(MainTheme, true));
