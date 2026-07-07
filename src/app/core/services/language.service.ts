import { Injectable, inject, PLATFORM_ID } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import { TranslateService } from '@ngx-translate/core';

@Injectable({ providedIn: 'root' })
export class LanguageService {
  private translate = inject(TranslateService);
  private platformId = inject(PLATFORM_ID);
  private readonly STORAGE_KEY = 'lang';
  private readonly SUPPORTED = ['fr', 'en'];

  init(): void {
    console.log('LanguageService.init() démarré');
    let lang = 'en';

    if (isPlatformBrowser(this.platformId)) {
      const saved = localStorage.getItem(this.STORAGE_KEY);
      const browserLang = this.translate.getBrowserLang();
      lang = saved ?? (browserLang && this.SUPPORTED.includes(browserLang) ? browserLang : 'en');//language detection logic quel langage to use
        // Logique de priorité :
      // 1. Si une langue est déjà sauvegardée (saved) -> on l'utilise
      // 2. Sinon, si la langue du navigateur est détectée ET supportée -> on l'utilise
      // 3. Sinon -> 'en' par défaut
    }

    console.log('Appel de translate.use avec:', lang);
    // .use(lang) charge le fichier de traduction correspondant
    this.translate.use(lang).subscribe({
      next: () => console.log('✅ Traduction chargée avec succès'),
      error: (err) => console.error('❌ Erreur de chargement des traductions:', err),
    });
  }
 // Méthode publique pour changer la langue manuellement
  switchLang(lang: string): void {
    this.translate.use(lang).subscribe({
      error: (err) => console.error('❌ Erreur de changement de langue:', err),
    });
    if (isPlatformBrowser(this.platformId)) {
      localStorage.setItem(this.STORAGE_KEY, lang);
    }
  }

  get currentLang(): string | null { // Getter : permet d'accéder à la langue actuelle comme une propriété -> languageService.currentLang
    return this.translate.getCurrentLang();// Retourne la langue actuellement active dans ngx-translate
  }
}