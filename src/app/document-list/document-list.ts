import { Component, signal } from '@angular/core';
import { DocumentService } from '../services/document-list'
import { AuthService } from '../services/auth.service';

@Component({
  selector: 'app-document-list',
  imports: [],
  templateUrl: './document-list.html',
  styleUrl: './document-list.css'
})
export class DocumentList {
  id = ""
  title=""
  document:any;
  error='';
  loggedIn:any

  private _showCreateDoc = signal(false)
  showCreateDoc = this._showCreateDoc.asReadonly()

  constructor(
    private documentService:DocumentService,
    private authService:AuthService
  ){this.loggedIn=authService.loggedIn}
  
  openDoc(id:string){
    this.documentService.getDocById(id).subscribe({
      next: (response) => {
        this.document = response;
        console.log('Document loaded:', response);
      },
      error: (err) => {
        this.error = 'Failed to load document: ' + err.message;
        console.error('Error loading document:', err);
      }
    });
  }

  openCreateDoc(){
    this._showCreateDoc.set(true)
  }

  createDoc(title:string){
    this.documentService.createDoc(title).subscribe({
      next: (response) =>{
        alert("Document named '" + response.title + "' has been successfully created (id: " + response.id + ")")
        this._showCreateDoc.set(false);
      },
      error: (err) => {
        alert("Could not create document.")
      }
    })
  }

  getDocTitle(e:Event){
    let t = (e.target as HTMLInputElement).value
    this.title = t;
  }
}
