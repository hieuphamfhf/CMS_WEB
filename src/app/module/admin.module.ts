import { NgModule } from '@angular/core';
import { NgZorroAntdModule } from 'src/app/module/ng-zorro-antd.module';
import { CommonModule } from '@angular/common';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { RouterModule, Routes } from '@angular/router';
import { NzSpaceModule } from 'ng-zorro-antd/space';
import { ScrollingModule } from '@angular/cdk/scrolling';
import { ComponentModule } from 'src/app/module/component.module';
import { AdminComponent } from 'src/app/components/admin/admin.component';
import { AdminGuard } from 'src/app/helper/admin.guard';
import { EditPermissionComponent } from 'src/app/components/admin/edit.permission/edit.permission.component';


const routes: Routes = [
  {
    path: '**',
    component: AdminComponent,
    canActivate: [AdminGuard],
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
  declarations: [AdminComponent, EditPermissionComponent],
  providers: []
})
export class AdminModule {
}
