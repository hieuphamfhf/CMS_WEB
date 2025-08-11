import {NgModule} from '@angular/core';
import {BrowserModule} from '@angular/platform-browser';
import {AppRoutingModule} from 'src/app/app-routing.module';
import {AppComponent} from 'src/app/app.component';
import {HTTP_INTERCEPTORS, HttpClientModule} from '@angular/common/http';
import {ApiInterceptor, DEFAULT_TIMEOUT, TimeoutInterceptor} from './helper';
import {NgZorroAntdModule} from 'src/app/module/ng-zorro-antd.module';
import {BrowserAnimationsModule} from '@angular/platform-browser/animations';
import {FormsModule, ReactiveFormsModule} from '@angular/forms';
import {PageNotFoundComponent} from 'src/app/components/page-not-found/page-not-found.component';
import {IndexComponent} from 'src/app/components/index/index.component';
import {NavComponent} from 'src/app/components/nav/nav.component';
import {LoginComponent} from 'src/app/components/login/login.component';
import {NZ_I18N, NZ_ICONS, zh_TW} from 'ng-zorro-antd';
import {IconDefinition} from '@ant-design/icons-angular';
import * as AllIcons from '@ant-design/icons-angular/icons';
import {StoreModule} from '@ngrx/store';
import * as clearanceStore from 'src/app/store';
import {EffectsModule} from '@ngrx/effects';
import {StoreRouterConnectingModule} from '@ngrx/router-store';
import {StoreDevtoolsModule} from '@ngrx/store-devtools';
import {ClearanceReducer, SearchReducer} from 'src/app/store/reducers/clearance.reducer';
import {registerLocaleData} from '@angular/common';
import zh from '@angular/common/locales/zh';
import {ComponentModule} from 'src/app/module/component.module';
import {HttpErrorInterceptor} from 'src/app/helper/http.error.interceptor';
import {ConvertDateInterceptor} from 'src/app/helper/convert-date-interceptor.service';
import {NgEventBus} from 'ng-event-bus';
import {SettingsComponent} from 'src/app/components/settings/settings.component';
import {AccountReducer} from 'src/app/store/reducers/account.reducer';
import {FileSaverModule} from 'ngx-filesaver';

const antDesignIcons = AllIcons as {
  [key: string]: IconDefinition;
};
const icons: IconDefinition[] = Object.keys(antDesignIcons).map(key => antDesignIcons[key]);

registerLocaleData(zh);

@NgModule({
  declarations: [
    AppComponent,
    LoginComponent,
    NavComponent,
    IndexComponent,
    PageNotFoundComponent,
    SettingsComponent
  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
    HttpClientModule,
    FormsModule,
    ReactiveFormsModule,
    BrowserAnimationsModule,
    NgZorroAntdModule,
    ComponentModule,
    FileSaverModule,
    // StoreModule.forRoot(clearanceStore.reducer),
    StoreModule.forRoot({}),
    StoreModule.forFeature('clearances', ClearanceReducer),
    StoreModule.forFeature('params', SearchReducer),
    StoreModule.forFeature('authentication', AccountReducer),
    EffectsModule.forRoot(clearanceStore.effects),
    StoreRouterConnectingModule.forRoot(),
    StoreDevtoolsModule.instrument({maxAge: 250}),
  ],
  providers: [
    NgEventBus,
    {provide: NZ_ICONS, useValue: icons},
    {provide: NZ_I18N, useValue: zh_TW},
    {provide: HTTP_INTERCEPTORS, useClass: ConvertDateInterceptor, multi: true},
    {provide: HTTP_INTERCEPTORS, useClass: ApiInterceptor, multi: true},
    {provide: HTTP_INTERCEPTORS, useClass: HttpErrorInterceptor, multi: true},
    {provide: HTTP_INTERCEPTORS, useClass: TimeoutInterceptor, multi: true},
    {provide: DEFAULT_TIMEOUT, useValue: 600000},
  ],
  bootstrap: [AppComponent]
})
export class AppModule {
}
