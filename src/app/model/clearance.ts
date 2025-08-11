import {EntityState} from '@ngrx/entity';
import {BaseModel} from './base.model';

export interface Clearance extends BaseModel {
  sid: number;
  lineItem: string; // 項次
  clearanceId: string; // 報關單號碼
  clearanceTime: Date; // 報關時間--- miss end date 
  clearanceFiles: string; // 報關單附件
  caseNum: string; // 請購/轉運案號
  lotNum: string; // 批號
  batchNum: string; // 批次
  boeNum: string; // 押匯(併案)案號
  purchaseDept: string; // 請購部門
  purchaseDeptCode: string; // 請購部門代號
  matCode: string; // 材料編號
  specificationCode: string; // 規格代號
  chName: string; // 中文品名
  enName: string; // 英文品名
  vnName: string; // 越文品名
  invoiceEnName: string; // 發票上英文品名
  description: string; // 報關單敘述
  hsCode: string; // 報關稅則
  taxRate: number; // 報關稅率
  rawMaterial: string; // 原料品
  co: string; // 產證
  analysisClassification: string; // 分析分類
  analysisClassificationDocNumber: string; // 分析分類公文號碼
  analysisClassificationExpireDate: Date; // 有效期限 YYYY/MM/DD
  analysisClassificationDocFiles: string; // 分析分類附件
  inspectionItem: string; // 屬需檢驗項目
  inspectionDoc: string; // 檢驗公文依據
  inspectionFiles: string; // 檢驗公文附件
  inspectionDocEffectiveTime: Date; // 生效時間 YYYY/MM/DD
  taxFreeContract: string; // 免稅註記
  taxFreeContractNumber: string; // 免稅合同編號
  taxFreeContractItem: string; // 免稅合同對應項目
  taxFreeContractFile: string; // 免稅合同附件
  chemical: string; // 化學品
  msds: string; // MSDS
  files: string[]; // 其他附件
  remark: string; // 其他備註
  handoverDate: Date; // 交接日
  handler: string; // 經辦
  exportCorp: string; // 出口公司
  exemptionInstruction: string; // 免稅說明
  origin: string; // 產地
  valueNote: string; // 價值備註
  clearanceRemark: string; // 報關單備註

  createdBy: string;
  createdTime: Date;
  updatedBy: string;
  updatedTime: Date;
}

export interface ClearanceState extends EntityState<Clearance> {

}
