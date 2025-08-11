import {NgModule} from '@angular/core';
import {NgZorroAntdModule} from 'src/app/module/ng-zorro-antd.module';
import {CommonModule} from '@angular/common';
import {DetailsComponent, SearchComponent} from 'src/app/components/form';
import {FormsModule, ReactiveFormsModule} from '@angular/forms';
import {RouterModule, Routes} from '@angular/router';
import {NzSpaceModule} from 'ng-zorro-antd/space';
import {ClearanceFileComponent} from 'src/app/components/modal/clearance-file/clearance-file.component';
import {SelectFileThemeComponent} from 'src/app/components/select-file-theme/select-file-theme.component';
import {ScrollingModule} from '@angular/cdk/scrolling';
import {ComponentModule} from 'src/app/module/component.module';
import {InsertClearanceComponent} from 'src/app/components/modal/insert-clearance/insert-clearance.component';
import {AuthGuard} from 'src/app/helper/auth.guard';


const routes: Routes = [
  {
    path: 'search',
    component: SearchComponent,
    canActivate: [AuthGuard],
    data: {
      breadcrumb: 'Search'
    }
  },
  {
    path: 'detail',
    component: DetailsComponent,
    canActivate: [AuthGuard],
    data: {
      breadcrumb: 'Detail'
    }
  },
  {
    path: '**',
    redirectTo: 'search'
  }
];

@NgModule({
  imports: [
    RouterModule.forChild(routes),
    CommonModule,
    NgZorroAntdModule,
    ReactiveFormsModule,
    NzSpaceModule,
    FormsModule,
    ScrollingModule,
    ComponentModule
  ],
  declarations: [SearchComponent, DetailsComponent, ClearanceFileComponent, SelectFileThemeComponent, InsertClearanceComponent],
  providers: []
})
export class FormModule {
}
