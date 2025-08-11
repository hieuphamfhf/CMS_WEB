import {NgModule} from '@angular/core';
import {CustomUploadComponent} from 'src/app/components/custom/customUpload/custom.upload.component';
import {NgZorroAntdModule} from 'src/app/module/ng-zorro-antd.module';
import {UploadFileHistoryComponent} from 'src/app/components/custom/uploadFileHistory/upload.file.history.component';
import {CommonModule} from '@angular/common';

@NgModule({
  imports: [
    NgZorroAntdModule,
    CommonModule
  ],
  declarations: [CustomUploadComponent, UploadFileHistoryComponent],
  exports: [
    CustomUploadComponent,
    UploadFileHistoryComponent
  ],
  providers: []
})
export class ComponentModule {
}
