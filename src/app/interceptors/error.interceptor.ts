import { Injectable } from '@angular/core';
import { HttpEvent, HttpHandler, HttpInterceptor, HttpRequest, HttpErrorResponse } from '@angular/common/http';
import { Observable, throwError } from 'rxjs';
import { catchError } from 'rxjs/operators';

@Injectable()
export class ErrorInterceptor implements HttpInterceptor {
  intercept(req: HttpRequest<any>, next: HttpHandler): Observable<HttpEvent<any>> {
    return next.handle(req).pipe(
      catchError((error: HttpErrorResponse) => {
        // إذا كان هناك خطأ
        console.error('HTTP Error Occurred:', {
          status: error.status,
          message: error.message,
          error: error.error,
        });

        // إعادة إرسال الخطأ
        return throwError(() => error);
      })
    );
  }
}
