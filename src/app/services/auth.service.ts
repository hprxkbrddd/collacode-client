import { Injectable, signal } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable, of } from 'rxjs';
import { map, catchError } from 'rxjs/operators';

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private apiUrl = 'http://localhost:8084/collacode/v1/auth';
  private _loggedIn = signal(false);
  loggedIn = this._loggedIn.asReadonly();

  constructor(private http: HttpClient) {}

  setLoggedIn(status:boolean){
    this._loggedIn.set(status)
  }

  // Получить токен
  getToken(username: string, password: string) {
    console.log("sending post request to "+this.apiUrl+"/token. body: {username: "+username+", password: "+password+"}")
    return this.http.post(this.apiUrl+'/token', { username, password }, { 
      responseType: 'text' 
    });
  }

  // Сохранить токен
  saveToken(token: string): void {
    console.log("retrieved token. saving...")
    localStorage.setItem('jwt_token', token);
    console.log("token saved")
  }

  // Получить токен из хранилища
  getStoredToken(): string | null {
    console.log("localStorage token: "+localStorage.getItem('jwt_token'))
    return localStorage.getItem('jwt_token');
  }

  // Удалить токен
  removeToken(): void {
    console.log("removing token")
    localStorage.removeItem('jwt_token');
  }

  saveUsername(username:string):void{
    console.log("retrieved username. saving...")
    localStorage.setItem('username', username);
    console.log("username saved")
  }

  getStoredUsername(): string | null {
    console.log("localStorage username: "+localStorage.getItem('username'))
    return localStorage.getItem('username');
  }

  removeUsername(): void {
    console.log("removing username")
    localStorage.removeItem('username');
  }

  validateStoredToken(): Observable<boolean> {
    const headers = new HttpHeaders()
        .set("Authorization", `Bearer ${this.getStoredToken()}`);
    
    console.debug("sending request to /validate endpoint with token");
    
    return this.http.get(this.apiUrl + "/validate", { headers }).pipe(
        map(() => {
            console.debug("token is valid");
            return true;
        }),
        catchError(error => {
            console.debug("token is NOT valid. logging out...", error);
            this.removeToken();
            this.removeUsername();
            this._loggedIn.set(false);
            return of(false);
        })
    );
}
}