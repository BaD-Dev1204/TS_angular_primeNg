import { ApplicationConfig } from '@angular/core';
import { providePrimeNG } from 'primeng/config';
import { MessageService } from 'primeng/api';

import { ServiceTheme } from './service.theme';
import { IS_DARK } from './theme.tokens';

/**
 * Provider global de thème
 * Configure PrimeNG + ThemeService + DI
 */
export const provideTheme = (theme: any, isDark: boolean = false): ApplicationConfig => {
  return {
    providers: [
      /**
       * PrimeNG global config
       */
      providePrimeNG({
        theme: {
          preset: theme,
          options: {
            darkModeSelector: '.dark',
            cssLayer: {
              name: 'primeng',
              order: 'theme, base, primeng',
            },
          },
        },
      }),

      /**
       * Injecte le boolean dark mode initial
       */
      {
        provide: IS_DARK,
        useValue: isDark,
      },

      /**
       * Theme service runtime
       */
      ServiceTheme,

      /**
       * Toast / messages PrimeNG
       */
      MessageService,
    ],
  };
};
