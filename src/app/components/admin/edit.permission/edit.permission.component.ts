import {Component, Input, OnInit} from '@angular/core';
import {PermissionType} from '../../../model/permission';
import {Utils} from '../../../helper/utils';
import {AccountService} from '../../../api/account.service';
import {NzDrawerRef} from 'ng-zorro-antd';

@Component({
  selector: 'app-index',
  templateUrl: './edit.permission.component.html',
  styleUrls: ['./edit.permission.component.css']
})
export class EditPermissionComponent implements OnInit {
  @Input() notesId: string;
  @Input() permissionType: PermissionType;
  @Input() mode: string;
  PERMISSION = PermissionType.All;
  PERMISSION_BASE = PermissionType.BaseAdmin;
  checked: boolean;

  constructor(
    public utils: Utils,
    private accountService: AccountService,
    private drawerRef: NzDrawerRef) {
  }

  ngOnInit(): void {
    this.checked = (this.permissionType & this.PERMISSION_BASE) === this.PERMISSION_BASE;
  }

  permissionCheckEvent(event: boolean): void {
    this.permissionType = event ? this.permissionType | PermissionType.BaseAdmin : this.permissionType ^ PermissionType.BaseAdmin;
  }

  saveUpdate(): void {
    this.accountService
      .updateAccount({notesId: this.notesId, permissionType: this.permissionType})
      .subscribe(() => this.drawerRef.close());
  }

  saveInsert(): void {
    this.accountService
      .insertAccount({notesId: this.notesId, permissionType: this.permissionType})
      .subscribe(() => this.drawerRef.close());
  }
}
