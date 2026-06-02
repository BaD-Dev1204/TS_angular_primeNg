import { Component } from '@angular/core';
import { ToggleSwitch, ToggleSwitchModule } from 'primeng/toggleswitch';
import { ServiceTheme } from '../../../../themes/service.theme';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-theme-toggle-switch',
  imports: [ToggleSwitch, ToggleSwitchModule, FormsModule],
  templateUrl: './theme-toggle-switch.html',
  styleUrl: './theme-toggle-switch.css',
})
export class ThemeToggleSwitch {
  checked: boolean;

  constructor(public themeService: ServiceTheme) {
    this.checked = this.themeService.isDarkTheme();
  }

  onToggle(value: boolean) {
    this.checked = value;

    if (value) {
      this.themeService.set('dark');
    } else {
      this.themeService.set('light');
    }
  }

  /**
   * Texte dynamique selon le mode actuel
   */
  get label(): string {
    return this.checked ? 'Dark' : 'Light';
  }
}
