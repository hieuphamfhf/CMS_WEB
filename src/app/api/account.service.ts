import {Injectable} from '@angular/core';
import {HttpClient} from '@angular/common/http';
import {Observable} from 'rxjs';
import {tap} from 'rxjs/operators';
import {Permission} from 'src/app/model';


class ACURL {
  static get LOGIN(): string {
    return '/api/Account/Login';
  }

  static get GETACCOUNT(): string {
    return '/api/Account/GetAccount';
  }

  static get UPDATEACCOUNT(): string {
    return '/api/Account/UpdateAccount';
  }

  static get INSERTACCOUNT(): string {
    return '/api/Account/InsertAccount';
  }

  static get DELETEACCOUNT(): string {
    return '/api/Account/DeleteAccount';
  }
}

@Injectable({
  providedIn: 'root'
})
export class AccountService {
  private USERSTATUS = 'USERSTATUS';

  constructor(private http: HttpClient) {
  }

  public getLoginStatus(): any {
    const status = localStorage.getItem(this.USERSTATUS);
    return JSON.parse(status === undefined || status === null ? '{}' : status);
  }

  public saveLoginStatus(user: any): void {
    localStorage.setItem(this.USERSTATUS, JSON.stringify(user));
  }

  public getAccount(ac: Permission): Observable<Permission[]> {
    return this.http.post<Permission[]>(ACURL.GETACCOUNT, ac);
  }

  public insertAccount(ac: Permission): Observable<number> {
    return this.http.post<number>(ACURL.INSERTACCOUNT, ac);
  }

  public updateAccount(ac: Permission): Observable<number> {
    return this.http.post<number>(ACURL.UPDATEACCOUNT, ac);
  }

  public deleteAccount(ac: Permission): Observable<number> {
    return this.http.post<number>(ACURL.DELETEACCOUNT, ac);
  }

  public Login(ac: any): Observable<{ loginPass: string; permission: Permission }> {
    return this.http.post<{ loginPass: string; permission: Permission }>(ACURL.LOGIN, ac)
      .pipe(
        tap(() => {
          if (ac.remember) {
            this.saveLoginStatus(ac);
          }
        })
      );
  }
}
