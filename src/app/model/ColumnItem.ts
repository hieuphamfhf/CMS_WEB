import {NzTableFilterFn, NzTableFilterList, NzTableSortFn, NzTableSortOrder} from 'ng-zorro-antd';

export interface ColumnItem {
  name: string;
  width: string;
  breakWord: boolean;
  sortOrder?: NzTableSortOrder;
  sortFn?: NzTableSortFn | boolean;
  sortColumnKey?: string;
  listOfFilter?: NzTableFilterList;
  filterFn?: NzTableFilterFn;
  filterMultiple?: boolean;
  sortDirections?: NzTableSortOrder[];
}
