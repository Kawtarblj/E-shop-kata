import { Component, inject } from '@angular/core';
import { ThemeService } from '../../../core/services/theme.service';


@Component({
 selector:'app-theme-switcher',
 standalone:true,
 templateUrl:'./theme-switcher.html'
})
export class ThemeSwitcher {

 private themeService =inject(ThemeService);
theme = this.themeService.currentTheme;



 toggle(){

   this.themeService.toggleTheme();

 }

}