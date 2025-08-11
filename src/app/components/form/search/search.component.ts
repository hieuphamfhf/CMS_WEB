import { Component, forwardRef, Inject, OnInit, ViewChild, ViewContainerRef } from '@angular/core';
import { Observable } from 'rxjs';
import { FormBuilder, FormGroup } from '@angular/forms';
import { Store } from '@ngrx/store';
import * as actions from 'src/app/store';
import { accountSelector, Logout, selectAllClearances, selectParams } from 'src/app/store';
import { Clearance, ClearanceState, ColumnItem, PageInfo } from 'src/app//model';
import { concatMap, map, take, tap } from 'rxjs/operators';
import { AppSignalRService } from 'src/app/api/app.signalr.service';
import { NzModalService } from 'ng-zorro-antd';
import { InsertClearanceComponent } from 'src/app/components/modal/insert-clearance/insert-clearance.component';
import { Utils } from 'src/app/helper/utils';
import { FormService } from 'src/app/api/form.service';
import { NgEventBus } from 'ng-event-bus';
import { pageInfoEvent, searchLoading, triggerSearch } from 'src/app/model/eventBus.key';
import { PermissionType } from 'src/app/model/permission';

import { NzTableQueryParams } from 'ng-zorro-antd/table';

@Component({
  selector: 'app-search',
  templateUrl: './search.component.html',
  styleUrls: ['./search.component.css']
})
export class SearchComponent implements OnInit {
  moment = require('moment');
  listObColumn: Observable<ColumnItem[]>;
  listOfData: Observable<Clearance[]>;
  editPermission: Observable<boolean>;
  topAdminPermission: Observable<boolean>;
  searchParams: FormGroup;
  pageIndex = 1;
  pageSize = 10;
  sortKey: string;
  sortOrder: string;
  total = 1;
  isLoading: boolean;

  constructor(
    @Inject(forwardRef(() => FormBuilder)) private formBuilder: FormBuilder,
    private store: Store<ClearanceState>,
    private appSignalRService: AppSignalRService,
    private modal: NzModalService,
    private viewContainerRef: ViewContainerRef,
    private formService: FormService,
    public utils: Utils,
    private eventBus: NgEventBus) {
    this.listOfData = this.store.select(selectAllClearances);
    this.editPermission = this.store.select(accountSelector)
      .pipe(
        map(result => result.user.permissionType),
        map(permission => (permission & PermissionType.BaseAdmin) === PermissionType.BaseAdmin)
      );
    this.topAdminPermission = this.store.select(accountSelector)
      .pipe(
        map(result => result.user.permissionType),
        map(permission => (permission & PermissionType.TopAdmin) === PermissionType.TopAdmin)
      );
    this.store.select(selectParams)
      .pipe(
        tap(_ =>
          this.searchParams = this.formBuilder.group({
            hsCode: [null], matCode: [null], clearanceId: [null],ClearanceQueryStartDate:[null],
            ClearanceQueryEndDate:[null],description: [null], invoiceEnName: [null], chName: [null]
          })
        ),
        concatMap(x => x),
        take(1),
        tap(params => {
          this.searchParams.patchValue({
            hsCode: params.hsCode,
            matCode: params.matCode,
            clearanceId: params.clearanceId,
            ClearanceQueryStartDate: params.ClearanceQueryStartDate, 
            ClearanceQueryEndDate: params.ClearanceQueryEndDate, 
            description: params.description,
            invoiceEnName: params.invoiceEnName,
            chName: params.chName
          });
        })
      ).subscribe();

    // this.appSignalRService.filesChanged$.subscribe(_ => this.search());
    eventBus.on(searchLoading).subscribe((message: boolean) => this.isLoading = message);
    eventBus.on(triggerSearch).subscribe(() => this.search(true));
    eventBus.on(pageInfoEvent)
      .pipe(
        tap(console.log)
      )
      .subscribe((pageInfo: PageInfo) => {
        this.total = pageInfo.total;
        // this.pageInfo.pageSize = pageInfo.pageSize;
        // this.pageInfo.pageIndex = pageInfo.pageIndex;
        // this.pageInfo.total = pageInfo.total;
      });
  }

  ngOnInit(): void {
    this.listObColumn = this.utils.setFormColumn();
    this.search(true);
  }

  search(reset: boolean): void {
    if (reset) {
      this.pageIndex = 1;
    }
    console.log({ total: this.total, pageIndex: this.pageIndex, pageSize: this.pageSize });
    const params = {
      ...this.searchParams.value, pageInfo: {
        total: this.total, pageIndex: this.pageIndex, pageSize: this.pageSize, sortKey: this.sortKey, sortOrder: this.sortOrder
      }
    };
    this.store.dispatch({ type: actions.ClearanceActionType.SEARCHCLEARANCEPARAM, payload: params });
  }

  loadDataFromServer(
    pageIndex: number,
    pageSize: number,
    sortField: string | null,
    sortOrder: string | null,
    filter: Array<{ key: string; value: string[] }>
  ): void {
    this.isLoading = true;
    this.sortKey = sortField;
    this.sortOrder = sortOrder;
    this.search(false);
    this.isLoading = false;
    // this.randomUserService.getUsers(pageIndex, pageSize, sortField, sortOrder, filter).subscribe(data => {
    //   this.loading = false;
    //   this.total = 200; // mock the total data here
    //   this.listOfRandomUser = data.results;
    // });
  }

  onQueryParamsChange(params: NzTableQueryParams): void {
    console.log(params);
    const { pageSize, pageIndex, sort, filter } = params;
    const currentSort = sort.find(item => item.value !== null);
    const sortField = (currentSort && currentSort.key) || null;
    const sortOrder = (currentSort && currentSort.value) || null;
    this.loadDataFromServer(pageIndex, pageSize, sortField, sortOrder, filter);
  }

  resetForm(e: MouseEvent): void {
    e.preventDefault();
    this.store.dispatch({ type: actions.ClearanceActionType.RESETCLEARANCEPARAM });
    this.searchParams.patchValue({
      hsCode: null,
      matCode: null,
      clearanceId: null,
      ClearanceQueryStartDate:null,
      ClearanceQueryEndDate:null,
      description: null,
      invoiceEnName: null,
      chName: null
    });
    this.search(false);
  }

  addClearance(e: Event): void {
    e.preventDefault();
    const modal = this.modal.create({
      nzContent: InsertClearanceComponent,
      nzStyle: { width: '90%' },
      nzViewContainerRef: this.viewContainerRef,
      nzMaskClosable: false,
      nzComponentParams: {},
      nzFooter: null,
      // nzOnOk: () => new Promise(resolve => setTimeout(resolve, 1000)),
      // nzFooter: [
      //   {
      //     label: '取消',
      //     type: 'primary',
      //     onClick: () => {
      //       modal.close();
      //     }
      //   },
      //   {
      //     label: '確定',
      //     onClick: files => {
      //       modal.close();
      //     }
      //   }
      // ]
    });
  }

  logOut(): void {
    this.store.dispatch(new Logout());
  }

  downloadClearance($event: MouseEvent): void {
    $event.preventDefault();
    this.formService.ExportExcel(this.searchParams.value)
      .subscribe({
        complete() {
        }
      });
  }
}
