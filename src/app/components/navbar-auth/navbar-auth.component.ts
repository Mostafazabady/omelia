import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { HttpClientModule } from '@angular/common/http';
import { ReactiveFormsModule } from '@angular/forms';
import { Router, RouterModule } from '@angular/router';
import { TranslateModule, TranslateService } from '@ngx-translate/core';

@Component({
  selector: 'app-navbar-auth',
  standalone: true,
  imports: [CommonModule, RouterModule, ReactiveFormsModule, HttpClientModule, TranslateModule],
  templateUrl: './navbar-auth.component.html',
  styleUrls: ['./navbar-auth.component.scss']
})
export class NavbarAuthComponent implements OnInit {
  currentLang: string = 'en';
  constructor(private translate: TranslateService,private _Router:Router) {
    // تعيين اللغة الافتراضية إلى العربية عند تحميل الموقع
    this.translate.setDefaultLang('ar');
    this.translate.use('ar');
    // ضبط اتجاه الصفحة إلى من اليمين إلى اليسار
    // document.documentElement.dir = 'ltr';
    this.translate.onLangChange.subscribe((event) => {
      this.currentLang = event.lang;
      document.body.className = event.lang === 'ar' ? 'rtl' : 'ltr';
      document.documentElement.lang = event.lang; // تغيير لغة العنصر HTML
    });
  }

  ngOnInit(): void {
    // استرجاع اللغة المحفوظة من localStorage
    const savedLanguage = localStorage.getItem('selectedLanguage') || 'ar'; // اللغة الافتراضية 'ar'
    this.translate.use(savedLanguage);
  }
  switchLanguage(language: string) {
    this.translate.use(language);
    // document.documentElement.dir = language === 'ar' ? 'rtl' : 'ltr';
    localStorage.setItem('selectedLanguage', language);
  }

  // تغيير ايقونة الفتح و القفل //
  isLocked: boolean = false;
  toggleIcon() {
    this.isLocked = !this.isLocked;
  }
  // تغيير ايقونة الفتح و القفل //


  signOut(): void {
    localStorage.removeItem('_token')
    this._Router.navigate(['/login'])
  }
}
