import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { PathologyApiService } from './pathology-api.service';
import { PathologyTest, TestOrder } from './models';

@Component({ standalone: true, imports: [CommonModule, ReactiveFormsModule], template: `
<div class="page-heading"><div><p class="eyebrow">PATIENT CARE</p><h1>Test orders</h1><p class="subheading">Register patients and track today’s lab requests.</p></div><span class="counter">{{ orders.length }} today</span></div>
<div class="columns"><section class="card form-card"><div class="card-heading"><div><h2>New patient order</h2><p>Patient details and selected test</p></div><span class="round-icon">＋</span></div><form [formGroup]="form" (ngSubmit)="save()"><label>Patient name<input formControlName="patientName" placeholder="Full name"></label><label>Phone number<input formControlName="phone" placeholder="10-digit phone number"></label><label>Pathology test<select formControlName="testId"><option value="">Choose a test</option><option *ngFor="let test of tests" [value]="test.id">{{ test.testName }} ({{ test.testCode }}) · ₹{{ test.price }}</option></select></label><button class="primary" [disabled]="saving || form.invalid || tests.length===0">{{ saving ? 'Creating…' : 'Create test order' }}</button></form><p class="feedback success" *ngIf="message">{{ message }}</p><p class="feedback error" *ngIf="error">{{ error }}</p></section>
<section class="card table-card"><div class="card-heading"><div><h2>Today’s orders</h2><p>Orders created today, newest first</p></div></div><p *ngIf="loading" class="muted">Loading orders…</p><div class="table-wrap" *ngIf="!loading"><table><thead><tr><th>ORDER</th><th>PATIENT</th><th>TEST</th><th>DATE</th><th>STATUS</th></tr></thead><tbody><tr *ngFor="let o of orders"><td class="code">{{ o.orderNumber }}</td><td><strong>{{ o.patientName }}</strong><small class="code">{{ o.phone }}</small></td><td>{{ o.testName }}</td><td>{{ o.orderDate }}</td><td><span class="badge" [class.done]="o.status==='COMPLETED'">{{ o.status }}</span></td></tr></tbody></table><p class="empty" *ngIf="orders.length===0">No orders yet today.</p></div></section></div>` })
export class OrdersComponent implements OnInit {
  private api = inject(PathologyApiService); private fb = inject(FormBuilder);
  form = this.fb.group({ patientName: ['', [Validators.required, Validators.maxLength(100)]], phone: ['', [Validators.required, Validators.pattern(/^[0-9]{7,15}$/)]], testId: ['', Validators.required] });
  tests: PathologyTest[] = []; orders: TestOrder[] = []; loading = false; saving = false; message = ''; error = '';
  ngOnInit() { this.api.tests().subscribe({ next: x => this.tests=x, error: e => this.error=this.messageOf(e) }); this.load(); }
  load() { this.loading=true; this.api.todayOrders().subscribe({ next:x=>{this.orders=x;this.loading=false;}, error:e=>{this.error=this.messageOf(e);this.loading=false;} }); }
  save() { if (this.form.invalid) return; this.saving=true; this.message=''; this.error=''; const v=this.form.getRawValue(); this.api.addOrder({ patientName:v.patientName!, phone:v.phone!, testId:Number(v.testId) }).subscribe({ next:o=>{this.message=`Order ${o.orderNumber} created.`;this.form.reset();this.saving=false;this.load();}, error:e=>{this.error=this.messageOf(e);this.saving=false;} }); }
  private messageOf(e:any) { return e.error?.message ?? 'Could not connect to the server. Check that the backend is running.'; }
}
