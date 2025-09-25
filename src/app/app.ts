import { Component } from '@angular/core';
import { Auth } from "./auth/auth";
import { DocumentList } from "./document-list/document-list";

@Component({
  selector: 'app-root',
  imports: [Auth, DocumentList],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {}
