import {createFeatureSelector} from '@ngrx/store';
import {clearanceAdapter, clearanceParamsAdapter} from 'src/app/store/adapters';
import {ClearanceParamsState, ClearanceState} from 'src/app/model';

export const clearanceSelector = createFeatureSelector<ClearanceState>('clearances');

export const {selectAll: selectAllClearances} = clearanceAdapter.getSelectors(clearanceSelector);

// export const {selectIds: selectIds} = clearanceAdapter.getSelectors(clearanceSelector);

export const clearanceParamsSelector = createFeatureSelector<ClearanceParamsState>('params');

export const {selectAll: selectParams} = clearanceParamsAdapter.getSelectors(clearanceParamsSelector);
