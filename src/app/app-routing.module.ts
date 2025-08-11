import {NgModule} from '@angular/core';
import {RouterModule, Routes} from '@angular/router';
import {PageNotFoundComponent} from 'src/app/components/page-not-found/page-not-found.component';
import {LoginComponent} from 'src/app/components/login/login.component';
import {SettingsComponent} from 'src/app/components/settings/settings.component';


const routes: Routes = [
  {path: 'login', component: LoginComponent},
  {path: 'settings', component: SettingsComponent},
  {
    path: 'form', loadChildren: () => import('./module/form.module').then(module => module.FormModule),
    data: {
      breadcrumb: 'Form'
    }
  },
  {path: 'admin', loadChildren: () => import('./module/admin.module').then(module => module.AdminModule)},
  {path: '**', component: PageNotFoundComponent},
];

@NgModule({
  imports: [RouterModule.forRoot(routes, {enableTracing: false})],
  exports: [RouterModule]
})
export class AppRoutingModule {
}
