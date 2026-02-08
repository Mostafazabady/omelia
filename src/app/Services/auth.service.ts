import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class AuthService {

  constructor(private _HttpClient:HttpClient) {}
  signUpForm(userData:object):Observable<any>{
    return this._HttpClient.post(`http://omelia.runasp.net/api/Account/register`, userData)
  }
  loginForm(userData:object):Observable<any>{
    return this._HttpClient.post('http://omelia.runasp.net/api/Account/login', userData)
  }

  // modifyForm(userData:object):Observable<any>{
  //   return this._HttpClient.post('https://ecommerce.routemisr.com/api/v1/auth/signup', userData)
  // }
}
