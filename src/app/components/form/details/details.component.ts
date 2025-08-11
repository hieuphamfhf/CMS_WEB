import { Component, OnInit, ViewChild, ViewContainerRef } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { FormArray, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { FormService } from 'src/app/api/form.service';
import { ClearanceParams, ClearanceState, PermissionType } from 'src/app/model';
import { select, Store } from '@ngrx/store';
import { Location } from '@angular/common';
import { accountSelector, selectAllClearances } from 'src/app/store/selectors';
import { concatMap, filter, map, take, tap } from 'rxjs/operators';
import { NzButtonComponent, NzModalService } from 'ng-zorro-antd';
import { ClearanceFileComponent } from 'src/app/components/modal/clearance-file/clearance-file.component';
import { Utils } from 'src/app/helper/utils';
import { FileType } from 'src/app/model/fileType';
import * as actions from 'src/app/store/actions';
import { HttpErrorResponse } from '@angular/common/http';
import { NgEventBus } from 'ng-event-bus';
import { commitLoading, triggerSearch } from 'src/app/model/eventBus.key';
import { Observable } from 'rxjs';

export type EDITMODE = 'Insert' | 'Update';

@Component({
  selector: 'app-details',
  templateUrl: './details.component.html',
  styleUrls: ['./details.component.scss']
})
export class DetailsComponent implements OnInit {
  @ViewChild('btnEdit', { static: false }) btnEdit: NzButtonComponent;
  params: ClearanceParams = {
    sid: '',
    hsCode: '',
    matCode: '',
    clearanceId: '',
    ClearanceQueryStartDate: (new Date()),
    ClearanceQueryEndDate: (new Date()),
    chName: '',
    invoiceEnName: '',
    description: '',
    pageInfo: null
  };
  isModifyMode: boolean;
  isFileButtonDisable = true;
  isLoading: boolean;
  editPermission: Observable<boolean>;
  editMode: EDITMODE;
  validateForm: FormGroup;

  FileType = FileType;
  updatedBy: string;

  constructor(
    private route: ActivatedRoute,
    private fb: FormBuilder,
    private formService: FormService,
    private modal: NzModalService,
    private viewContainerRef: ViewContainerRef,
    private store: Store<ClearanceState>,
    private location: Location,
    public utils: Utils,
    private eventBus: NgEventBus) {
    // this.params.hsCode = this.route.snapshot.queryParamMap.get('HsCode');
    // this.params.matCode = this.route.snapshot.queryParamMap.get('MatCode');
    // this.params.clearanceId = this.route.snapshot.queryParamMap.get('ClearanceId');
    this.params.sid = this.route.snapshot.queryParamMap.get('Sid');
    // this.isModifyMode = this.route.snapshot.queryParamMap.has('Mode');

    this.store.select(accountSelector)
      .pipe(
        map(result => result.user.notesId)
      ).subscribe(x => { this.updatedBy = x; });

    this.editPermission = this.store.select(accountSelector)
      .pipe(
        map(result => result.user.permissionType),
        map(permission => (permission & PermissionType.BaseAdmin) === PermissionType.BaseAdmin)
      );
    eventBus.on(commitLoading).subscribe((message: boolean) => this.isLoading = message);
  }

  formatterPercent = (value: number): string => `${value} %`;
  parserPercent = (value: string): string => value.replace(' %', '');

  submitForm(): void {
    for (const ind in this.validateForm.controls) {
      if (this.validateForm.controls[ind].invalid) {
        this.validateForm.controls[ind].markAsDirty();
        this.validateForm.controls[ind].updateValueAndValidity();
        return;
      }
    }

    const self = this;
    const param = this.validateForm.value;
    param.taxRate /= 100;
    param.updatedBy = this.updatedBy;
    console.log(param);

    switch (this.editMode) {
      case 'Insert':
        this.formService.InsertClearance(param)
          .pipe()
          .subscribe({
            next(_) {
              self.eventBus.cast(triggerSearch);
            },
            error(_: HttpErrorResponse) {
              alert(`出錯了，資料未能成功儲存至資料庫。\n${_.error}`);
            },
            complete() {
              self.location.back();
            }
          });
        break;
      case 'Update':
        this.formService.UpdateClearance(param)
          .subscribe({
            next(_) {
              self.store.dispatch({
                type: actions.ClearanceActionType.UPDATECLEARANCE,
                payload: {
                  id: `${param.sid}`,
                  changes: param
                }
              });
            },
            error(_) {
              alert('出錯了，資料未能成功儲存至資料庫。');
            },
            complete() {
              self.location.back();
            }
          });
        break;
    }
  }

  ngOnInit(): void {
    this.initEditMode();
  }

  triggerEditMode(event: Event): void {
    event.preventDefault();
    this.isModifyMode = !this.isModifyMode;
    this.handleFormEnableOrDisable();
  }

  initEditMode(): void {
    this.editMode = (this.route.snapshot.queryParamMap.has('EditMode') ? this.route.snapshot.queryParamMap.get('EditMode') : 'Update') as EDITMODE;
    switch (this.editMode) {
      case 'Insert':
        this.isModifyMode = true;
        this.createEmptyForm();
        this.handleFormEnableOrDisable();
        break;
      case 'Update':
      default:
        this.store
          .pipe(
            select(selectAllClearances),
            concatMap(x => x),
            filter(result => result.sid === parseInt(this.params.sid, 10)),
            // filter(result => result.hsCode === this.params.hsCode),
            // filter(result => result.matCode === this.params.matCode),
            // filter(result => result.clearanceId === this.params.clearanceId),
            take(1),
            tap(data => {
              // console.log(data);
              this.validateForm = this.fb.group({
                sid: [data.sid],
                hsCode: [data.hsCode],    // HS CODE(報關稅則)
                matCode: [data.matCode], // 材料編號
                specificationCode: [data.specificationCode], // 規格代號
                clearanceId: [data.clearanceId, [Validators.required]], // 報關單號
                clearanceTime: [data.clearanceTime], // 報關時間
                clearanceRemark: [data.clearanceRemark], // 報關單備註
                clearanceFiles: [data.clearanceFiles],
                taxRate: [(data.taxRate * 100).toFixed(0)], // 報關稅率
                invoiceEnName: [data.invoiceEnName], // 發票上英文品名
                enName: [data.enName], // 英文品名
                chName: [data.chName], // 中文品名
                vnName: [data.vnName], // 越文品名
                description: [data.description], // 品名敘述(報關單敘述)
                co: [data.co], // 產證
                analysisClassification: [data.analysisClassification], // 分析分類
                analysisClassificationDocNumber: [data.analysisClassificationDocNumber], // 分析分類公文號碼
                analysisClassificationExpireDate: [data.analysisClassificationExpireDate], // 有效期限
                analysisClassificationDocFiles: [data.analysisClassificationDocFiles], // 分析分類物件
                rawMaterial: [data.rawMaterial], // 原料品
                chemical: [data.chemical], // 化學品
                inspectionItem: [data.inspectionItem], // 需檢驗項目
                inspectionDoc: [data.inspectionDoc], // 檢驗公文依據
                inspectionFiles: [data.inspectionFiles], // 檢驗公文附件
                inspectionDocEffectiveTime: [data.inspectionDocEffectiveTime], // 檢驗公文生效時間
                taxFreeContract: [data.taxFreeContract], // 免稅合同(免稅註記)
                taxFreeContractNumber: [data.taxFreeContractNumber], // 免稅合同編號
                taxFreeContractItem: [data.taxFreeContractItem], // 免稅合同對應項目
                taxFreeContractFile: [data.taxFreeContractFile], // 免稅合同附件
                msds: [data.msds], // MSDS
                remark: [data.remark], // 其他備註
                files: this.fb.array(data.files ? data.files : []), // 其他附件
                handoverDate: [data.handoverDate], // 更新日期
                createdBy: [data.createdBy],
                createdTime: [data.createdTime],
                updatedBy: [data.updatedBy],
                updatedTime: [data.updatedTime],

                caseNum: [data.caseNum], // 請購案號
                purchaseDept: [data.purchaseDept], // 請購部門
                purchaseDeptCode: [data.purchaseDeptCode], // 部門代號
                lotNum: [data.lotNum], // 批號
                batchNum: [data.batchNum], // 批次
                boeNum: [data.boeNum], // 押匯(併案)案號
              });
            })
          )
          .subscribe({
            complete: () => {
              this.handleFormEnableOrDisable();
            },
            error: (err) => {
              // console.log(err);
              this.location.back();
            }
          });
        break;
    }

  }

  createEmptyForm(): void {
    this.validateForm = this.fb.group({
      sid: [],
      hsCode: [],    // HS CODE(報關稅則)
      matCode: [], // 材料編號
      specificationCode: [], // 規格代號
      clearanceId: [null, [Validators.required]], // 報關單號
      clearanceTime: [], // 報關時間
      clearanceRemark: [], // 報關單備註
      clearanceFiles: [],
      taxRate: [0], // 報關稅率
      invoiceEnName: [], // 發票上英文品名
      enName: [], // 英文品名
      chName: [], // 中文品名
      vnName: [], // 越文品名
      description: [], // 品名敘述(報關單敘述)
      co: [], // 產證
      analysisClassification: [], // 分析分類
      analysisClassificationDocNumber: [], // 分析分類公文號碼
      analysisClassificationExpireDate: [], // 有效期限
      analysisClassificationDocFiles: [], // 分析分類物件
      rawMaterial: [], // 原料品
      chemical: [], // 化學品
      inspectionItem: [], // 需檢驗項目
      inspectionDoc: [], // 檢驗公文依據
      inspectionFiles: [], // 檢驗公文附件
      inspectionDocEffectiveTime: [], // 檢驗公文生效時間
      taxFreeContract: [], // 免稅合同(免稅註記)
      taxFreeContractNumber: [], // 免稅合同編號
      taxFreeContractItem: [], // 免稅合同對應項目
      taxFreeContractFile: [], // 免稅合同附件
      msds: [], // MSDS
      remark: [], // 其他備註
      files: this.fb.array([]), // 其他附件
      handoverDate: [], // 更新日期
      createdBy: [],
      createdTime: [],
      updatedBy: [],
      updatedTime: [],

      caseNum: [], // 請購案號
      purchaseDept: [], // 請購部門
      purchaseDeptCode: [], // 部門代號
      lotNum: [], // 批號
      batchNum: [], // 批次
      boeNum: [], // 押匯(併案)案號
    });
  }

  handleFormEnableOrDisable(): void {
    this.setFormElementDisable();

    if (this.isModifyMode) {
      this.validateForm.enable();
      this.isFileButtonDisable = this.isModifyMode && !this.validateForm.get('clearanceId').value;
      // console.log(this.isFileButtonDisable);
    } else {
      this.isFileButtonDisable = true;
      this.validateForm.disable();
    }
  }

  setFormElementDisable(): void {
    if (this.isModifyMode) {
      this.validateForm.enable();
      this.validateForm.get('clearanceId').disable();
    } else {
      this.validateForm.disable();
    }
  }

  locationBack(e: Event): void {
    e.preventDefault();
    this.location.back();
  }

  selectClearanceFile(e: Event, controlsName: string): void {
    e.preventDefault();
    if (!String(this.validateForm.get('clearanceId').value).trim()) {
      alert('請先輸入報關單號!');
      return;
    }

    const modal = this.modal.create({
      nzContent: ClearanceFileComponent,
      nzStyle: { width: '70%' },
      nzViewContainerRef: this.viewContainerRef,
      nzMaskClosable: false,
      nzComponentParams: {
        clearanceId: this.validateForm.get('clearanceId').value,
        selectedFiles: this.validateForm.get(controlsName).value
      },
      nzOnOk: () => new Promise(resolve => setTimeout(resolve, 1000)),
      nzFooter: [
        {
          label: '取消',
          type: 'primary',
          onClick: () => {
            modal.close();
          }
        },
        {
          label: '確定',
          onClick: files => {
            console.log(files.checkPath);
            this.validateForm.get(controlsName).patchValue(files.checkPath);
            modal.close();
          }
        }
      ]
    });
  }

  clearanceIdChange(newObj: any): void {
    // newObj.preventDefault();
    this.isFileButtonDisable = this.isModifyMode && newObj.target.value.length === 0;
  }

  handleFileUpload(resp: { fileType: FileType; path: string }): void {
    switch (resp.fileType) {
      case FileType.Clearance:
        this.validateForm.get('clearanceFiles').patchValue(resp.path);
        // console.log(this.validateForm.get('clearanceFiles'));
        break;
      case FileType.AnalysisClassification:
        this.validateForm.get('analysisClassificationDocFiles').patchValue(resp.path);
        break;
      case FileType.Inspection:
        this.validateForm.get('inspectionFiles').patchValue(resp.path);
        break;
      case FileType.TaxFreeContract:
        this.validateForm.get('taxFreeContractFile').patchValue(resp.path);
        break;
      case FileType.MSDS:
        this.validateForm.get('msds').patchValue(resp.path);
        break;
      case FileType.Other:
        console.log(this.validateForm.get('files'));
        (this.validateForm.get('files') as FormArray).push(this.fb.control(resp.path));
        break;
    }
  }

  removePath(e: any): void {
    switch (e.fileType) {
      case FileType.Clearance:
        this.validateForm.get('clearanceFiles').patchValue('');
        break;
      case FileType.AnalysisClassification:
        this.validateForm.get('analysisClassificationDocFiles').patchValue('');
        break;
      case FileType.Inspection:
        this.validateForm.get('inspectionFiles').patchValue('');
        break;
      case FileType.TaxFreeContract:
        this.validateForm.get('taxFreeContractFile'
        ).patchValue('');
        break;
      case FileType.MSDS:
        this.validateForm.get('msds').patchValue('');
        break;
      case FileType.Other:
        let ind = 0;
        for (const value of (this.validateForm.get('files') as FormArray).controls) {
          if (e.path === value.value) {
            (this.validateForm.get('files') as FormArray).removeAt(ind);
            break;
          }
          ind += 1;
        }
        break;
    }
  }

  deleteClearance(): void {
    const self = this;
    this.isLoading = true;
    this.formService.DeleteClearance(this.validateForm.controls.sid.value)
      .subscribe({
        next(_) {
          self.store.dispatch({ type: actions.ClearanceActionType.DELETECLEARANCE, payload: self.validateForm.controls.sid.value });
        },
        error(_) {
          alert('出錯了，資料未能成功刪除。');
        },
        complete() {
          self.isLoading = false;
          self.location.back();
        }
      });
  }
}
