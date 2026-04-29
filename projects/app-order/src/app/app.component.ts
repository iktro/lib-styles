import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ButtonComponent } from '@lib-common';
import { AppConfigService, SupportedLanguage } from '@lib-common';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [ButtonComponent, CommonModule, FormsModule],
  template: `
    <div class="container">
      <h1>App Order 📦</h1>

      <div class="language-selector">
        <label for="lang">Language:</label>
        <select
          id="lang"
          [value]="currentLanguage"
          (change)="changeLanguage($event)"
        >
          <option value="fr">Français (FR) - RED</option>
          <option value="en">English (EN) - ORANGE</option>
        </select>
        <p class="current-lang">Current: <strong>{{ currentLanguage?.toUpperCase() }}</strong></p>
      </div>

      <div class="button-section">
        <lib-button>Order Button</lib-button>
      </div>
    </div>
  `,
  styles: [`
    .container {
      padding: 40px;
      text-align: center;
      max-width: 600px;
      margin: 0 auto;
    }

    .container h1 {
      color: #333;
      margin-bottom: 30px;
    }

    .language-selector {
      margin-bottom: 40px;
      padding: 20px;
      background-color: #f5f5f5;
      border-radius: 8px;
    }

    .language-selector label {
      font-weight: 600;
      margin-right: 10px;
    }

    .language-selector select {
      padding: 8px 12px;
      border: 2px solid #ccc;
      border-radius: 4px;
      font-size: 14px;
      cursor: pointer;
      background-color: white;
    }

    .language-selector select:hover {
      border-color: #666;
    }

    .current-lang {
      margin: 15px 0 0 0;
      color: #666;
      font-size: 14px;
    }

    .button-section {
      margin-top: 30px;
    }
  `]
})
export class AppComponent implements OnInit {
  currentLanguage: SupportedLanguage = 'fr';

  constructor(private appConfig: AppConfigService) {}

  ngOnInit(): void {
    // Set initial language to FR
    this.appConfig.setLanguage('fr');
    this.currentLanguage = this.appConfig.getLanguage();
  }

  changeLanguage(event: Event): void {
    const selectElement = event.target as HTMLSelectElement;
    const lang = selectElement.value as SupportedLanguage;
    this.appConfig.setLanguage(lang);
    this.currentLanguage = lang;
  }
}
