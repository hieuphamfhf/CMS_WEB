import {createEntityAdapter, EntityAdapter} from '@ngrx/entity';
import {ClearanceParams} from 'src/app/model';

const hash = require('object-hash');

function selectClearanceParamsId(): string {
  // In this case this would be optional since primary key is id
  // return hash.sha1(`${a.hsCode}${a.matCode}${a.clearanceId}`);
  return 'params';
}

function sortByName(a: ClearanceParams, b: ClearanceParams): number {
  return hash.sha1(a).localeCompare(hash.sha1(b));
}

export const clearanceParamsAdapter: EntityAdapter<ClearanceParams> =
  createEntityAdapter<ClearanceParams>({
    selectId: selectClearanceParamsId,
    sortComparer: sortByName,
  });
