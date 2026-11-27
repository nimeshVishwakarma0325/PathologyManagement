import { Injectable, inject } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';
import { PathologyTest, TestOrder, TestResult } from './models';

@Injectable({ providedIn: 'root' })
export class PathologyApiService {
  private http = inject(HttpClient);
  private base = 'http://localhost:8080/api';
  tests(search = ''): Observable<PathologyTest[]> { const params = search ? new HttpParams().set('search', search) : undefined; return this.http.get<PathologyTest[]>(`${this.base}/tests`, { params }); }
  addTest(value: Omit<PathologyTest, 'id'>): Observable<PathologyTest> { return this.http.post<PathologyTest>(`${this.base}/tests`, value); }
  todayOrders(): Observable<TestOrder[]> { return this.http.get<TestOrder[]>(`${this.base}/orders/today`); }
  pendingOrders(): Observable<TestOrder[]> { return this.http.get<TestOrder[]>(`${this.base}/orders/pending`); }
  addOrder(value: { patientName: string; phone: string; testId: number }): Observable<TestOrder> { return this.http.post<TestOrder>(`${this.base}/orders`, value); }
  addResult(id: number, value: { resultValue: string; technicianNotes: string }): Observable<TestResult> { return this.http.post<TestResult>(`${this.base}/orders/${id}/result`, value); }
  result(id: number): Observable<TestResult> { return this.http.get<TestResult>(`${this.base}/orders/${id}/result`); }
}
