import { InjectionToken } from '@angular/core';

/**
 * Token Angular pour injecter un boolean (dark mode initial)
 */
export const IS_DARK = new InjectionToken<boolean>('IS_DARK');
