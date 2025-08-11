import {Injectable} from '@angular/core';
import {Actions, Effect, ofType} from '@ngrx/effects';
import {FormService} from 'src/app/api/form.service';
import {Observable} from 'rxjs';
import {Action, Store} from '@ngrx/store';
import * as actions from 'src/app/store/actions';
import {map, switchMap, tap} from 'rxjs/operators';
import {ClearanceParams} from 'src/app/model';


@Injectable()
export class ClearanceEffect {
  @Effect()
  syncClearance$: Observable<Action> = this.action$
    .pipe(
      ofType(actions.ClearanceActionType.SEARCHCLEARANCEPARAM),
      switchMap(({payload}) => this.formService.GetClearancesByParams(payload as ClearanceParams).pipe(
        tap(() => this.store.dispatch({type: actions.ClearanceActionType.RESETCLEARANCE})),
        map(data => actions.GetClearances({payload: data}))
      )));


  constructor(private action$: Actions, private formService: FormService, private  store: Store) {
  }
}
