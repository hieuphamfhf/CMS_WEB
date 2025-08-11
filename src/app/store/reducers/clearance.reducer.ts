import {
  AddClearance,
  AddClearances,
  DeleteClearance,
  GetClearances,
  ResetClearance,
  ResetClearanceParam,
  SearchClearanceParam,
  UpdateClearance
} from '../actions';
import {createReducer, on} from '@ngrx/store';
import {ClearanceState, ClearanceParamsState} from 'src/app/model';
import {clearanceAdapter} from 'src/app/store/adapters/clearance.adapter';
import {clearanceParamsAdapter} from 'src/app/store/adapters/clearanceparams.adapter';

const initialState: ClearanceState = clearanceAdapter.getInitialState({});

const initialParamState: ClearanceParamsState = clearanceParamsAdapter.getInitialState({});

export const ClearanceReducer = createReducer(
  initialState,
  on(ResetClearance, (state) => clearanceAdapter.removeAll(state)),
  on(GetClearances, (state, {payload}) => clearanceAdapter.addMany(payload, {...state})),
  on(AddClearance, (state, {payload}) => clearanceAdapter.addOne(payload, {...state})),
  on(AddClearances, (state, {payload}) => clearanceAdapter.addMany(payload, {...state})),
  on(DeleteClearance, (state, {payload}) => clearanceAdapter.removeOne(payload, {...state})),
  on(UpdateClearance, (state, {payload}) => clearanceAdapter.updateOne<ClearanceState>(payload, state))
);

export const SearchReducer = createReducer(
  initialParamState,
  on(ResetClearanceParam, (state) => clearanceParamsAdapter.removeAll(state)),
  on(SearchClearanceParam, (state, {payload}) => clearanceParamsAdapter.upsertOne(payload, {...state}))
);


// export function reducer(state: ClearanceState = initialState, action: Action): ClearanceState {
//   return ClearanceReducer(state, action);
// }
//
// export function paramsReducer(state: ClearanceParamsState = initialParamState, action: Action): ClearanceParamsState {
//   return SearchReducer(state, action);
// }
