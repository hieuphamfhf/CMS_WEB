import {EntityState} from '@ngrx/entity';
import {PageInfo} from './pageInfo';

export interface ClearanceParams {
  sid: string;
  hsCode: string;    // HS CODE(報關稅則)
  matCode: string; // 材料編號
  clearanceId: string; // 報關單號
  ClearanceQueryStartDate: Date; // 報關查詢開始日期
  ClearanceQueryEndDate: Date; // 報關查詢結束日期
  invoiceEnName: string; // 發票英文品名
  chName: string; // 中文品名
  description: string; // 報關單敘述

  pageInfo: PageInfo;
}

export interface ClearanceParamsState extends EntityState<ClearanceParams> {
}
