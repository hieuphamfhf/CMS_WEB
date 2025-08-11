import {Injectable} from '@angular/core';
import {HttpEvent, HttpHandler, HttpHeaders, HttpInterceptor, HttpRequest} from '@angular/common/http';
import {Observable} from 'rxjs';

@Injectable()
export class ApiInterceptor implements HttpInterceptor {


  intercept(request: HttpRequest<any>, next: HttpHandler): Observable<HttpEvent<any>> {
    // const isAssets = !!request.url.match(/^.\//g);
    // const domain = environment.domain;
    // const port = '7002';
    const headers = new HttpHeaders({
      // 'Access-Control-Allow-Origin': `${domain}:${port}`,
      // 'Access-Control-Allow-Methods': 'GET, PUT, POST, DELETE, OPTIONS',
      // 'Access-Control-Allow-Headers': 'Content-Type, Access-Control-Allow-Headers, Authorization, X-Requested-With',
      // 'Content-Type': 'application/json; charset=utf-8',
      Accept: 'application/json'
    });

    const apiRequest = request.clone({
      // url: isAssets ? `${request.url}` : `${domain}:${port}/${request.url}`,
      url: `${request.url}`,
      headers,
      withCredentials: false
    });
    return next.handle(apiRequest);
  }
}
