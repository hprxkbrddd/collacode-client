import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable, throwError } from 'rxjs';
import { switchMap } from 'rxjs/operators';
import { AuthService } from './auth.service';
import { CrdtDocumentDTO } from '../types/crdt-types';

@Injectable({
  providedIn: 'root'
})
export class DocumentService {
  private apiUrl = 'http://localhost:8084/collacode/v1/doc';

  constructor(
    private http: HttpClient,
    private authService: AuthService
  ) {}

  getDocById(id: string): Observable<any> {
    console.log("trying to retrieve token");
    let token = localStorage.getItem('jwt_token');
    if (token == null) {
      throw new Error("jwt token ha arimasen");
    }
    
    console.log("token retrieved. forming headers");
    const headers = new HttpHeaders()
      .set("Authorization", `Bearer ${token}`);
    
    console.log('headers formed. auth header value: ' + headers.get('Authorization'));
    console.log("sending request to " + this.apiUrl + '/get-by-id/' + id);
    
    // Исправлено: убран лишний объект {} и правильно переданы headers
    return this.http.get(this.apiUrl + '/get-by-id/' + id, { headers, withCredentials: true });
  }

  createDoc(title: string): Observable<CrdtDocumentDTO> {
    console.debug("creating doc with title " + title + "...");
    const token = this.authService.getStoredToken();
    
    if (!token) {
        alert("Could not create document: Unauthorized");
        return throwError(() => new Error("jwt token is missing"));
    }

    // Цепочка из Observable
    return this.authService.validateStoredToken().pipe(
        switchMap(isValid => {
            if (!isValid) {
                alert("Could not create document: Token is no longer valid");
                return throwError(() => new Error("Token is no longer valid"));
            }

            const headers = new HttpHeaders()
                .set("Authorization", `Bearer ${token}`);
            
            return this.http.post<CrdtDocumentDTO>(this.apiUrl + '/create', title, { 
              headers,
              withCredentials: true
            });
        })
    );
}
}