import * as authentication from 'src/app/store/reducers/account.reducer';
import {createFeatureSelector} from '@ngrx/store';

// tslint:disable-next-line:no-empty-interface
export interface AccountState extends authentication.State {
}

export const AccountReducer = {
  authentication: authentication.AccountReducer
};

export const accountSelector = createFeatureSelector<AccountState>('authentication');
