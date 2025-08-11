import {Clearance} from 'src/app/model';
import {createEntityAdapter, EntityAdapter} from '@ngrx/entity';

function selectClearanceId(a: Clearance): string {
  // In this case this would be optional since primary key is id
  return `${a.sid}`;
}

function sortByName(a: Clearance, b: Clearance): number {
  return 0;
}

export const clearanceAdapter: EntityAdapter<Clearance> =
  createEntityAdapter<Clearance>({
    selectId: selectClearanceId,
    sortComparer: sortByName,
  });
