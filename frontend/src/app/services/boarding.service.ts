import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class BoardingService {
  private apiUrl = 'http://localhost:5000/api/boarding-sequence/min';

  constructor(private http: HttpClient) {}

  getMaxBoardingSequence(bookings: any[]): Observable<any> {
    return this.http.post<any>(this.apiUrl, { bookings });
  }
}
