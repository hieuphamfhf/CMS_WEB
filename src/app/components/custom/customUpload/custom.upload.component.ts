import {Component, EventEmitter, Input, OnInit, Output} from '@angular/core';
import {FileType} from 'src/app/model/fileType';
import {NzNotificationService, NzUploadFile, NzUploadXHRArgs} from 'ng-zorro-antd';
import {Observable, Subscription} from 'rxjs';
import {FormService} from 'src/app/api/form.service';
import {ClearanceFiles} from 'src/app/model';
import {tap} from 'rxjs/operators';
import {Observer} from 'rxjs/internal/types';

@Component({
  selector: 'app-custom-upload',
  templateUrl: './custom.upload.component.html',
  styleUrls: ['./custom.upload.component.css']
})
export class CustomUploadComponent implements OnInit {
  @Input() clearanceId: string;
  @Input() fileType: FileType | null;
  @Input() disabled: boolean;
  @Output() uploadSuccess = new EventEmitter(true);
  uploading: boolean;


  constructor(private formService: FormService, private notificationService: NzNotificationService) {
  }

  beforeUpload = (file: NzUploadFile, fileList: NzUploadFile[]) => new Observable((observer: Observer<boolean>) => {
    observer.next(true);
    observer.complete();
  });

  handleUpload = (item?: NzUploadXHRArgs): Subscription => {
    const self = this;
    const param: ClearanceFiles = {clearanceId: this.clearanceId, fileType: this.fileType, file: item.file, path: null};
    this.uploading = true;
    return this.formService.UploadFile(param)
      .pipe(
        tap(resp => {
          if (resp.length <= 0) {
            throw new Error('');
          }
          this.uploading = false;
          item.onSuccess(resp, item.file, resp);
          this.uploadSuccess.emit({fileType: this.fileType, path: resp});
        }))
      .subscribe({
        error(err) {
          self.notificationService.create(
            'error',
            'File Upload Failed.',
            'Something wrong. try more 1 time or contact Admin.',
            {nzPlacement: 'topLeft'});
          console.log(err);
          item.onError(err, item.file);
        }
      });
  };

  ngOnInit(): void {
  }

}
