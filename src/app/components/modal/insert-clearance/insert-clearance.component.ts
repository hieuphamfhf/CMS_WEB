import {Component, ViewChild} from '@angular/core';
import {NzButtonComponent, NzModalRef, NzNotificationService, NzUploadXHRArgs} from 'ng-zorro-antd';
import {Observable, Subscription} from 'rxjs';
import {finalize, tap} from 'rxjs/operators';
import {FormService} from 'src/app/api/form.service';
import {Clearance, ColumnItem} from 'src/app/model';
import {Utils} from 'src/app/helper/utils';
import {Router} from '@angular/router';
import {NgEventBus} from 'ng-event-bus';
import {triggerSearch} from 'src/app/model/eventBus.key';

@Component({
  selector: 'app-insert-clearance',
  templateUrl: './insert-clearance.component.html',
  styleUrls: ['./insert-clearance.component.scss']
})
export class InsertClearanceComponent {
  @ViewChild('showExcel', {static: true}) showExcel: NzButtonComponent;
  showInsertExcel: boolean;
  uploading: boolean;
  showExcelStr = '展開匯入Excel';
  listOfData: Clearance[];
  listObColumn: Observable<ColumnItem[]>;

  constructor(
    private formService: FormService, private notificationService: NzNotificationService,
    private router: Router, private modal: NzModalRef, private eventBus: NgEventBus, private utils: Utils) {
    this.listObColumn = this.utils.setFormColumn(['申報資訊', '更新日期']);
  }

  handleUpload = (item?: NzUploadXHRArgs): Subscription => {
    const self = this;
    this.uploading = true;
    return this.formService.UploadInsertClearanceExcel({file: item.file, path: null, clearanceId: null})
      .pipe(
        tap(resp => {
          if (!resp) {
            throw new Error('');
          }
          this.uploading = false;
          item.onSuccess(resp, item.file, resp);
          this.listOfData = resp;
        }),
      )
      .subscribe({
        error(err) {
          self.notificationService.create(
            'error',
            'File Upload Failed.',
            'Something wrong. try more 1 time or contact Admin.',
            {nzPlacement: 'topLeft'});
          console.log(err);
          item.onError(err, item.file);
          self.uploading = false;
        }
      });
  };

  showHideExcel(): void {
    this.showInsertExcel = !this.showInsertExcel;
    this.showExcelStr = this.showInsertExcel ? '關閉匯入Excel' : '展開匯入Excel';
  }

  insertClearances(): void {
    const self = this;
    this.uploading = true;
    this.formService.InsertClearances(this.listOfData)
      .pipe(
        finalize(() => {
          this.closeThisModal();
          this.uploading = false;
        })
      )
      .subscribe({
        next() {
          self.eventBus.cast(triggerSearch);
        },
        error(err) {
          self.notificationService.create(
            'error',
            'File Upload Failed.',
            'Something wrong. try more 1 time or contact Admin.',
            {nzPlacement: 'topLeft'});
        }
      });
  }

  closeThisModal(): void {
    this.modal.close();
  }

}
