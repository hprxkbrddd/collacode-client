import { Component, signal } from '@angular/core';
import { AuthService } from '../services/auth.service';
import { HttpClient, HttpHeaders } from '@angular/common/http';

@Component({
  selector: 'app-auth',
  imports: [],
  templateUrl: './auth.html',
  styleUrl: './auth.css'
})
export class Auth {
  username=""
  password=""
  error = '';
  token='';
  loggedIn:any;

  constructor(
    private authService: AuthService
  ) {
    this.loggedIn =this.authService.loggedIn
    const temp = localStorage.getItem('jwt_token');
    if (temp!=null){
      authService.setLoggedIn(true)
      this.token=temp
    }
  }
  

  // MOVE TO SERVICE
  login(username:string, password:string){
    if (username==''||password==''||username===null||password===null)
      throw new Error("empty credentials")
    this.authService.getToken(username, password).subscribe({
      next: (token) => {
        this.authService.saveToken(token);
        this.authService.saveUsername(username)
        this.token = token;
        this.error = '';
        this.authService.setLoggedIn(true)
      },
      error: (err) => {
        this.error = 'Login failed';
        this.token = '';
        alert("Wrong credentials")
        console.error('Error:', err);
        this.authService.setLoggedIn(false)
      }
    });
  }

  logout(){
    setTimeout(() =>{
      alert("Logged out")
      this.authService.setLoggedIn(false)
      this.authService.removeToken();
      this.authService.removeUsername();
    },500)
  }
  // MOVE TO SERVICE

  getUserName(event:Event){
    let name = (event.target as HTMLInputElement).value
    this.username = name;
  }

  getSavedUsername(){
    return localStorage.getItem("username")
  }

  getPassword(event:Event){
    let pass = (event.target as HTMLInputElement).value
    this.password = pass;
  }
}
