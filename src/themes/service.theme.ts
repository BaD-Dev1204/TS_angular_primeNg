import { Injectable, Inject } from '@angular/core';
import { IS_DARK } from './theme.tokens';

/**
 * Service qui gère le dark/light mode
 * en manipulant la classe "dark" sur <html>
 */
@Injectable({ providedIn: 'root' })
export class ServiceTheme {
  constructor(@Inject(IS_DARK) private isDark: boolean) {
    console.log('THEME_SERVICE INIT');

    this.set(this.isDark ? 'dark' : 'light');
  }

  /**
   * Force un thème
   */
  set(theme: 'dark' | 'light') {
    const html = document.documentElement;

    if (theme === 'dark') {
      html.classList.add('dark');
    } else {
      html.classList.remove('dark');
    }
  }

  /**
   * Toggle dark/light
   */
  toggleTheme() {
    document.documentElement.classList.toggle('dark');
  }

  /**
   * Check état actuel
   */
  isDarkTheme(): boolean {
    return document.documentElement.classList.contains('dark');
  }
}
