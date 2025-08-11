import {Injectable} from '@angular/core';
import {HttpErrorResponse, HttpEvent, HttpHandler, HttpInterceptor, HttpRequest} from '@angular/common/http';
import {Observable, throwError} from 'rxjs';
import {catchError, retry} from 'rxjs/operators';

@Injectable()
export class HttpErrorInterceptor implements HttpInterceptor {
  intercept(request: HttpRequest<any>, next: HttpHandler): Observable<HttpEvent<any>> {
    return next.handle(request)
      .pipe(
        retry(1),
        catchError((error: HttpErrorResponse) => {
          let errorMessage = {};
          if (error.error instanceof ErrorEvent) {
            // client-side error
            errorMessage = {message: error.message, error: error.error};
          } else {
            // server-side error
            errorMessage = {message: error.message, error: error.error};
          }
          // console.error(errorMessage);
          return throwError(errorMessage);
        })
      );
  }

}
