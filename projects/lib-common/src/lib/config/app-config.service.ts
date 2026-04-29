import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';

export type SupportedLanguage = 'fr' | 'en';

@Injectable({
  providedIn: 'root'
})
export class AppConfigService {
  private languageSubject = new BehaviorSubject<SupportedLanguage>('fr');
  public language$ = this.languageSubject.asObservable();

  constructor() {}

  /**
   * Set the application language
   * @param lang - 'fr' or 'en'
   */
  setLanguage(lang: SupportedLanguage): void {
    this.languageSubject.next(lang);
    document.documentElement.setAttribute('lang', lang);
  }

  /**
   * Get current language
   */
  getLanguage(): SupportedLanguage {
    return this.languageSubject.value;
  }
}
