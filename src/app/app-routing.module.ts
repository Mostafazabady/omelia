import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { appGuard } from './guards/app.guard';

const routes: Routes = [
  { path: '',  redirectTo: 'home', pathMatch: 'full' },
  { path: 'welcom-page',  loadComponent: () => import('./components/welcome-page/welcome-page.component').then((m) => m.WelcomePageComponent) },
  { path: 'home',  loadComponent: () => import('./components/home/home.component').then((m) => m.HomeComponent) },
  { path: 'login',  loadComponent: () => import('./components/log-in/log-in.component').then((m) => m.LoginComponent) },
  { path: 'sign-Up',  loadComponent: () => import('./components/sign-up/sign-up.component').then((m) => m.SignUpComponent) },
  { path: 'forgetPassword',  loadComponent: () => import('./components/forget-password/forget-password.component').then((m) => m.ForgotPasswordComponent) },
  { path: 'verify-your-account',  loadComponent: () => import('./components/verify-your-accout/verify-your-accout.component').then((m) => m.VerifyYourAccoutComponent) },
  { path: 'resetPassword',  loadComponent: () => import('./components/reset-password/reset-password.component').then((m) => m.ResetPasswordComponent) },
  { path: 'Register-a-case',  loadComponent: () => import('./components/register-a-case/register-a-case.component').then((m) => m.RegisterACaseComponent) },
  { path: 'follow-up-case',  loadComponent: () => import('./components/follow-up-case/follow-up-case.component').then((m) => m.FollowUpCaseComponent) },
  { path: 'follow-up-Allcases',  loadComponent: () => import('./components/follow-up-allcases/follow-up-allcases.component').then((m) => m.FollowUpAllcasesComponent) },
  { path: 'stuttering-test',  loadComponent: () => import('./components/stuttering-test/stuttering-test.component').then((m) => m.StutteringTestComponent) },
  { path: 'stuttering-result',  loadComponent: () => import('./components/stuttering-result/stuttering-result.component').then((m) => m.StutteringResultComponent) },
  { path: 'lisp-test',  loadComponent: () => import('./components/lisp-test/lisp-test.component').then((m) => m.LispTestComponent) },
  { path: 'lisp-result',  loadComponent: () => import('./components/lisp-result/lisp-result.component').then((m) => m.LispResultComponent) },
  { path: 'modify-user-profile',  loadComponent: () => import('./components/modify-user-profile/modify-user-profile.component').then((m) => m.ModifyUserProfileComponent) },
  { path: 'modify-doctor-profile',  loadComponent: () => import('./components/modify-doctor-profile/modify-doctor-profile.component').then((m) => m.ModifyDoctorProfileComponent) },
  { path: 'geem-test',  loadComponent: () => import('./components/geem-test/geem-test.component').then((m) => m.GeemTestComponent) },
  { path: 'el3en-test',  loadComponent: () => import('./components/el3en-test/el3en-test.component').then((m) => m.El3enTestComponent) },
  { path: 'caaf-test',  loadComponent: () => import('./components/caaf-test/caaf-test.component').then((m) => m.CaafTestComponent) },
  { path: 'ghain-test',  loadComponent: () => import('./components/ghain-test/ghain-test.component').then((m) => m.GhainTestComponent) },
  { path: 'kaaf-test',  loadComponent: () => import('./components/kaaf-test/kaaf-test.component').then((m) => m.KaafTestComponent) },
  { path: 'khaa-test',  loadComponent: () => import('./components/khaa-test/khaa-test.component').then((m) => m.KhaaTestComponent) },
  { path: 'laam-test',  loadComponent: () => import('./components/laam-test/laam-test.component').then((m) => m.LaamTestComponent) },
  { path: 'ra-test',  loadComponent: () => import('./components/ra-test/ra-test.component').then((m) => m.RaTestComponent) },
  { path: 'saad-test',  loadComponent: () => import('./components/saad-test/saad-test.component').then((m) => m.SaadTestComponent) },
  { path: 'sheen-test',  loadComponent: () => import('./components/sheen-test/sheen-test.component').then((m) => m.SheenTestComponent) },
  { path: 'zaa-test',  loadComponent: () => import('./components/zaa-test/zaa-test.component').then((m) => m.ZaaTestComponent) },
  { path: 'zaal-test',  loadComponent: () => import('./components/zaal-test/zaal-test.component').then((m) => m.ZaalTestComponent) },
  { path: 'zaay-test',  loadComponent: () => import('./components/zaay-test/zaay-test.component').then((m) => m.ZaayTestComponent) },
  { path: 'who-we-are',  loadComponent: () => import('./components/who-we-are/who-we-are.component').then((m) => m.WhoWeAreComponent) },
  { path: 'contact-us',  loadComponent: () => import('./components/contact-us/contact-us.component').then((m) => m.ContactUsComponent) },
  { path: '**',  loadComponent: () => import('./components/not-found/not-found.component').then((m) => m.NotFoundComponent) },
];

@NgModule({
  imports: [RouterModule.forRoot(routes, { scrollPositionRestoration: 'enabled' })],
  exports: [RouterModule]
})
export class AppRoutingModule { }
















// canActivate: [appGuard],
// canActivate: [appGuard],
// canActivate: [appGuard],
// canActivate: [appGuard],
// canActivate: [appGuard],
// canActivate: [appGuard],
// canActivate: [appGuard],
// canActivate: [appGuard],
// canActivate: [appGuard],
// canActivate: [appGuard],
// canActivate: [appGuard],
// canActivate: [appGuard],
// canActivate: [appGuard],
// canActivate: [appGuard],
// canActivate: [appGuard],
// canActivate: [appGuard],
// canActivate: [appGuard],
// canActivate: [appGuard],
// canActivate: [appGuard],
// canActivate: [appGuard],
// canActivate: [appGuard],
// canActivate: [appGuard],
// canActivate: [appGuard],
// canActivate: [appGuard],
// canActivate: [appGuard],
// canActivate: [appGuard],
// canActivate: [appGuard],
// canActivate: [appGuard],
// canActivate: [appGuard],
// canActivate: [appGuard],
// canActivate: [appGuard],
// canActivate: [appGuard],