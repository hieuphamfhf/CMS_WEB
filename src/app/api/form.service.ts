import {Injectable} from '@angular/core';
import {HttpClient, HttpParams} from '@angular/common/http';
import {Observable} from 'rxjs';
import {concatMap, finalize, map, take, tap} from 'rxjs/operators';
import {Clearance, ClearanceFiles, ClearanceParams, SearchResponse} from '../model';
import {AppSignalRService} from './app.signalr.service';
import {NgEventBus} from 'ng-event-bus';
import {commitLoading, pageInfoEvent, searchLoading} from '../model/eventBus.key';
import {FileSaverService} from 'ngx-filesaver';

class FORMURL {
  static get GETFORM(): string {
    return '/api/Form/GetForm';
  }

  static get INSERT(): string {
    return '/api/FORM/InsertForm';
  }

  static get UPDATEFORM(): string {
    return '/api/Form/UpdateForm';
  }

  static get DELETEFORM(): string {
    return '/api/Form/DeleteForm';
  }

  static get GETCLEARANCEFILE(): string {
    return '/api/Form/GetReferenceFile';
  }

  static get UPLOADFILE(): string {
    return '/api/FORM/UploadFile';
  }

  static get UPLOADINSERTCLEARANCEEXCEL(): string {
    return '/api/FORM/UploadInsertClearanceExcel';
  }

  static get GETEXCEL(): string {
    return '/api/FORM/ExportExcel';
  }
}

@Injectable({
  providedIn: 'root'
})
export class FormService {

  constructor(
    private http: HttpClient,
    private readonly eventBus: NgEventBus,
    private readonly appSignalRService: AppSignalRService,
    private readonly fileSaverService: FileSaverService) {
  }

  GetClearances(): Observable<Clearance[]> {
    // return this.http.get<CustomsClearance[]>('./assets/mockData.json');
    return this.http.post<Clearance[]>(`${FORMURL.GETFORM}`, {});
  }

  GetClearancesByParams(params: ClearanceParams): Observable<Clearance[]> {
    this.eventBus.cast(searchLoading, true);
    return this.http.post<SearchResponse>(`${FORMURL.GETFORM}`, params)
      .pipe(
        finalize(() => this.eventBus.cast(searchLoading, false)),
        tap(x => this.eventBus.cast(pageInfoEvent, x.pageInfo)),
        map(x => x.clearances)
      );
  }


  GetClearance(params: ClearanceParams): Observable<Clearance> {
    return this.http.post<Clearance[]>(`${FORMURL.GETFORM}`, params)
      .pipe(
        finalize(() => this.eventBus.cast(searchLoading, false)),
        concatMap(x => x),
        take(1)
      );
  }

  InsertClearance(param: Clearance): Observable<number> {
    this.eventBus.cast(commitLoading, true);
    return this.http.post<number>(`${FORMURL.INSERT}`, [param])
      .pipe(
        finalize(() => this.eventBus.cast(commitLoading, false)));
  }

  InsertClearances(param: Clearance[]): Observable<number> {
    this.eventBus.cast(commitLoading, true);
    return this.http.post<number>(`${FORMURL.INSERT}`, param)
      .pipe(
        finalize(() => this.eventBus.cast(commitLoading, false)));
  }

  UpdateClearance(value: Clearance): Observable<number> {
    this.eventBus.cast(commitLoading, true);
    return this.http.post<number>(`${FORMURL.UPDATEFORM}`, value)
      .pipe(
        finalize(() => this.eventBus.cast(commitLoading, false)));
  }

  DeleteClearance(value: number): Observable<number> {
    this.eventBus.cast(commitLoading, true);
    return this.http.post<number>(`${FORMURL.DELETEFORM}`, [value])
      .pipe(
        finalize(() => this.eventBus.cast(commitLoading, false)));
  }

  DeleteClearances(value: number[]): Observable<number> {
    const values = value.map(v => v);
    this.eventBus.cast(commitLoading, true);

    return this.http.post<number>(`${FORMURL.DELETEFORM}`, values)
      .pipe(
        finalize(() => this.eventBus.cast(commitLoading, false)));
  }

  GetReferenceFile(param: ClearanceFiles): Observable<ClearanceFiles[]> {
    return this.http.post<ClearanceFiles[]>(`${FORMURL.GETCLEARANCEFILE}`, param);
  }

  UploadFile(param: ClearanceFiles): Observable<string> {
    const formData = new FormData();
    Object.keys(param).forEach(e => {
      formData.append(e, param[e]);
    });
    return this.http.post<string>(`${FORMURL.UPLOADFILE}`, formData);
  }

  UploadInsertClearanceExcel(param: ClearanceFiles): Observable<Clearance[]> {
    const formData = new FormData();
    Object.keys(param).filter(val => val).forEach(e => {
      formData.append(e, param[e]);
    });
    return this.http.post<Clearance[]>(`${FORMURL.UPLOADINSERTCLEARANCEEXCEL}`, formData);
  }


  ExportExcel(params: ClearanceParams): Observable<any> {
    const fileName = '匯出資料.xlsx';
    return this.http.post(FORMURL.GETEXCEL, params, {
      observe: 'response',
      responseType: 'blob'
    })
      .pipe(
        tap(response =>
          this.fileSaverService.save(response.body, fileName))
      );
  }
}
