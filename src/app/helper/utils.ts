import { Injectable } from '@angular/core';
import { Clearance, ColumnItem, Permission, PermissionType } from 'src/app/model';
import { Observable, of } from 'rxjs';
import { concatMap, filter, toArray } from 'rxjs/operators';

@Injectable({
  providedIn: 'root'
})
export class Utils {
  isStringEmpty(str: string): boolean {
    return str && str.trim().length > 0;
  }

  getFileName(path: string): string {
    return !path ? '' : path.replace(/^.*[\\\/]/, '');
  }

  getFileExt(path: string): string {
    return /(?:\.([^.]+))?$/.exec(path)[1];
  }

  getPermissionTypeStr(permissions: PermissionType): string {
    for (const type in PermissionType) {
      if (parseInt(type, 10) === permissions) {
        return PermissionType[type];
      }
    }
  }

  splitPermissionType(permissions: PermissionType): PermissionType[] {
    if (permissions === PermissionType.None) {
      return [permissions];
    }

    return Object.values(PermissionType)
      .filter((permission: PermissionType) => (permission !== PermissionType.None))
      .filter((permission: PermissionType) => (permission !== PermissionType.All))
      .filter((permission: PermissionType) => (permissions & permission) === permission)
      .map(permission => permission as PermissionType);
  }

  setFormColumn(hideColumn?: string[]): Observable<ColumnItem[]> {
    const allColumn: Observable<ColumnItem[]> = of([
      {
        name: '申報資訊',
        width: '100px',
        breakWord: false,
        sortOrder: null,
        filterMultiple: false,
        sortDirections: [null, null]
      },
      {
        name: 'HS CODE',
        width: '120px',
        breakWord: false,
        sortOrder: null,
        // sortFn: (a: Clearance, b: Clearance) => parseInt(a.hsCode, 10) - parseInt(b.hsCode, 10),
        sortFn: true,
        sortColumnKey: 'HsCode',
        filterMultiple: false
      },
      {
        name: '材料編號',
        width: '100px',
        breakWord: false,
        sortOrder: null,
        // sortFn: (a: Clearance, b: Clearance) => a.matCode.localeCompare(b.matCode),
        sortFn: true,
        sortColumnKey: 'MatCode',
        filterMultiple: false
      },
      {
        name: '報關單號',
        width: '100px',
        breakWord: false,
        sortOrder: null,
        // sortFn: (a: Clearance, b: Clearance) => a.clearanceId.localeCompare(b.clearanceId),
        sortFn: true,
        sortColumnKey: 'ClearanceId',
        filterMultiple: false
      },
      {
        name: '報關時間',
        width: '120px',
        breakWord: false,
        sortOrder: null,
        // sortFn: (a: Clearance, b: Clearance) => parseInt(a.hsCode, 10) - parseInt(b.hsCode, 10),
        sortFn: true,
        sortColumnKey: 'clearanceTime',
        filterMultiple: false
      },
     

      {
        name: '發票英文名稱',
        width: '250px',
        breakWord: true,
        sortOrder: null,
        filterMultiple: false,
        sortDirections: [null, null]
      },
      {
        name: '品名敘述',
        width: '250px',
        breakWord: true,
        sortOrder: null,
        filterMultiple: false,
        sortDirections: [null, null]
      },
      {
        name: '產證',
        width: '70px',
        breakWord: false,
        sortOrder: null,
        filterMultiple: false,
        sortDirections: [null, null]
      },
      
      {
        name: '更新日期',
        width: '100px',
        breakWord: false,
        sortOrder: null,
        sortFn: (a: Clearance, b: Clearance) => a.updatedTime.toString().localeCompare(b.updatedTime.toString()),
        filterMultiple: false,
      }]);

    return hideColumn ?
      allColumn.pipe(concatMap(x => x), filter(column => !hideColumn.includes(column.name)), toArray())
      : allColumn;
  }

  setPermissionColumn(): Observable<ColumnItem[]> {
    return of([
      {
        name: 'NoteSID',
        width: '80px',
        breakWord: false,
        sortOrder: null,
        sortFn: (a: Permission, b: Permission) => a.notesId.localeCompare(b.notesId),
        filterMultiple: false,
        sortDirections: [null, null]
      },
      {
        name: '權限',
        width: '80px',
        breakWord: false,
        sortOrder: null,
        filterMultiple: false,
        sortDirections: [null, null]
      },
      {
        name: '',
        width: '80px',
        breakWord: false,
        sortOrder: null,
        filterMultiple: false,
        sortDirections: [null, null]
      }]);
  }
}
