import {createAction, props} from '@ngrx/store';
import {Clearance, ClearanceParams} from 'src/app/model';
import {Update} from '@ngrx/entity';

export enum ClearanceActionType {
  RESETCLEARANCEPARAM = '[CLEARANCE] RESETPARAM',
  SEARCHCLEARANCEPARAM = '[CLEARANCE] SEARCHPARAM',
  RESETCLEARANCE = '[CLEARANCE] RESET',
  GETCLEARANCE = '[CLEARANCE] GET',
  GETCLEARANCES = '[CLEARANCE] GETBYPARAMS',
  ADDCLEARANCE = '[CLEARANCE] ADD',
  ADDCLEARANCES = '[CLEARANCE] ADDS',
  UPDATECLEARANCE = '[CLEARANCE] UPDATE',
  UPDATECLEARANCE_SUCCESS = '[CLEARANCE] UPDATE_SUCCESS',
  UPDATECLEARANCE_FAIL = '[CLEARANCE] UPDATE_FAIL',
  DELETECLEARANCE = '[CLEARANCE] DELETE',
  DELETECLEARANCE_SUCCESS = '[CLEARANCE] DELETE_SUCCESS',
  DELETECLEARANCE_FAIL = '[CLEARANCE] DELETE_FAIL',
}

export const ResetClearanceParam = createAction(ClearanceActionType.RESETCLEARANCEPARAM);
export const SearchClearanceParam = createAction(ClearanceActionType.SEARCHCLEARANCEPARAM, props<{ payload: ClearanceParams }>());

export const ResetClearance = createAction(ClearanceActionType.RESETCLEARANCE);

export const getClearance = createAction(ClearanceActionType.GETCLEARANCE, props<{ payload: Clearance }>());

export const GetClearances = createAction(ClearanceActionType.GETCLEARANCES, props<{ payload: Clearance[] }>());

export const AddClearance = createAction(ClearanceActionType.ADDCLEARANCE, props<{ payload: Clearance }>());
export const AddClearances = createAction(ClearanceActionType.ADDCLEARANCES, props<{ payload: Clearance[] }>());

export const UpdateClearance = createAction(ClearanceActionType.UPDATECLEARANCE, props<{ payload: Update<Clearance> }>());
export const UpdateClearanceSuccess = createAction(ClearanceActionType.UPDATECLEARANCE_SUCCESS, props<{ payload: number }>());
export const UpdateClearanceFail = createAction(ClearanceActionType.UPDATECLEARANCE_FAIL, props<{ payload: any }>());

export const DeleteClearance = createAction(ClearanceActionType.DELETECLEARANCE, props<{ payload: string }>());
export const DeleteClearanceSuccess = createAction(ClearanceActionType.DELETECLEARANCE_SUCCESS, props<{ payload: number }>());
export const DeleteClearanceFail = createAction(ClearanceActionType.DELETECLEARANCE_FAIL, props<{ payload: any }>());



