import {Component, forwardRef, Inject, OnInit} from '@angular/core';
import {Location} from '@angular/common';
import {Observable} from 'rxjs';
import {Utils} from 'src/app/helper/utils';
import {FormBuilder, FormGroup} from '@angular/forms';
import {AccountService} from 'src/app/api/account.service';
import {ColumnItem, Permission, PermissionType} from 'src/app/model';
import {NzDrawerService} from 'ng-zorro-antd';
import {EditPermissionComponent} from 'src/app/components/admin/edit.permission/edit.permission.component';

@Component({
  selector: 'app-search',
  templateUrl: './admin.component.html',
  styleUrls: ['./admin.component.css']
})
export class AdminComponent implements OnInit {
  isLoading: boolean;
  dataSet: Observable<Permission[]>;
  listObColumn: Observable<ColumnItem[]>;
  searchParam: FormGroup;

  constructor(
    @Inject(forwardRef(() => FormBuilder)) private formBuilder: FormBuilder,
    private drawerService: NzDrawerService,
    public utils: Utils,
    private location: Location,
    private accountService: AccountService) {
    this.listObColumn = utils.setPermissionColumn();

    this.searchParam = this.formBuilder.group({
      notesId: [null], permissionType: [null]
    });
  }

  ngOnInit(): void {
  }

  search(): void {
    this.dataSet = this.accountService.getAccount(this.searchParam.value);
  }

  deleteAccount(datum: Permission): void {
    this.accountService.deleteAccount(datum).subscribe(() => this.search());
  }

  addAccount(event: MouseEvent, account: Permission): void {
    event.preventDefault();

    const drawerRef = this.drawerService.create<EditPermissionComponent, {
      notesId: string;
      permissionType: PermissionType;
      mode: string;
    }>({
      nzTitle: '',
      nzContent: EditPermissionComponent,
      nzContentParams: {...account, mode: 'insert'}
    });

    drawerRef.afterClose.subscribe(() => this.search());
  }

  updateAccount(event: MouseEvent, account: Permission): void {
    event.preventDefault();

    const drawerRef = this.drawerService.create<EditPermissionComponent, {
      notesId: string;
      permissionType: PermissionType;
      mode: string;
    }>({
      nzTitle: '',
      nzContent: EditPermissionComponent,
      nzContentParams: {...account, mode: 'update'}
    });

    drawerRef.afterClose.subscribe(() => this.search());
  }

  locationBack(event: MouseEvent): void {
    event.preventDefault();
    this.location.back();
  }
}
