import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { UserLoginDto } from '../models/dto/user-login-dto';
import { LoginResponse } from '../models/dto/login-response';

@Injectable({
  providedIn: 'root'
})
export class AuthJwtService {

  constructor(private http: HttpClient) { }

  url: String = "http://localhost:8080/auth";

  login(userDto: UserLoginDto): Observable<LoginResponse>{
    return this.http.post<LoginResponse>(`${this.url}/log-in`, userDto);
  }

}
