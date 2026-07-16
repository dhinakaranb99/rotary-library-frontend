import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class Library {
  
  private apiUrl = 'https://localhost:7201/api';  
  constructor(private http: HttpClient) { }

  private getHeaders() {
    const token = localStorage.getItem('jwt_token');
    return { headers: new HttpHeaders().set('Authorization', `Bearer ${token}`) };
  }

  login(credentials: any): Observable<any> {
    return this.http.post(`${this.apiUrl}/Auth/login`, credentials);
  }

  getBooks(): Observable<any[]> {
    return this.http.get<any[]>(`${this.apiUrl}/Books`, this.getHeaders());
  }
  
  addBook(book: any): Observable<any> {
    return this.http.post(`${this.apiUrl}/Books`, book, this.getHeaders());
  }

  updateBook(id: number, payload: any): Observable<any> {
    return this.http.put(`${this.apiUrl}/Books/${id}`, payload, this.getHeaders());
  }

  deleteBook(id: number): Observable<any> {
    return this.http.delete(`${this.apiUrl}/Books/${id}`, this.getHeaders());
  }

  getMembers(): Observable<any[]> {
    return this.http.get<any[]>(`${this.apiUrl}/Members`, this.getHeaders());
  }

  addMember(member: any): Observable<any> {
    return this.http.post(`${this.apiUrl}/Members`, member, this.getHeaders());
  }

  updateMember(id: number, payload: any): Observable<any> {
    return this.http.put(`${this.apiUrl}/Members/${id}`, payload, this.getHeaders());
  }

  deleteMember(id: number): Observable<any> {
    return this.http.delete(`${this.apiUrl}/Members/${id}`, this.getHeaders());
  }

  getIssues(): Observable<any[]> {
    return this.http.get<any[]>(`${this.apiUrl}/BookIssues`, this.getHeaders());
  }

  issueBook(bookId: number, memberId: number): Observable<any> {
    return this.http.post<any>(
      `${this.apiUrl}/BookIssues/issue?bookId=${bookId}&memberId=${memberId}`, 
      {}, 
      this.getHeaders()
    );
  }

  returnBook(issueId: number): Observable<any> {
    return this.http.post<any>(
      `${this.apiUrl}/BookIssues/return/${issueId}`, 
      {}, 
      this.getHeaders()
    );
  }

  getSystemUsers(): Observable<any> {
    return this.http.get(`${this.apiUrl}/Auth/users`, this.getHeaders());
  }

  createSystemUser(payload: any): Observable<any> {
    return this.http.post(`${this.apiUrl}/Auth/users/create`, payload, this.getHeaders());
  }

  deleteSystemUser(id: number): Observable<any> {
    return this.http.delete(`${this.apiUrl}/Auth/users/delete/${id}`, this.getHeaders());
  }
getSystemNotification(): Observable<any> {
  return this.http.get(`${this.apiUrl}/Auth/system-notification`, this.getHeaders());
}
}