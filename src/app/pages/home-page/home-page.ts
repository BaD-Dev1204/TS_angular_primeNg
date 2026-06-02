import { Component } from '@angular/core';
import { ThemeToggleSwitch } from '../../shared/components/theme-toggle-switch/theme-toggle-switch';

@Component({
  selector: 'app-home-page',
  imports: [ThemeToggleSwitch],
  templateUrl: './home-page.html',
  styleUrl: './home-page.css',
})
export class HomePage {}
