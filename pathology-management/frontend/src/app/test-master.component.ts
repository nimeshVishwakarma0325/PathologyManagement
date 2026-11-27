import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { PathologyApiService } from './pathology-api.service';
import { PathologyTest } from './models';

@Component({ standalone: true, imports: [CommonModule, ReactiveFormsModule], template: `
<div class="page-heading"><div><p class="eyebrow">CATALOGUE</p><h1>Test master</h1><p class="subheading">Manage the pathology tests available for patient orders.</p></div><span class="counter">{{ tests.length }} tests</span></div>
<div class="columns"><section class="card form-card"><div class="card-heading"><div><h2>Add a test</h2><p>Enter test details and pricing</p></div><span class="round-icon">＋</span></div>
<form [formGroup]="form" (ngSubmit)="save()"><label>Test name<input formControlName="testName" placeholder="e.g. Complete Blood Count"></label><label>Test code<input formControlName="testCode" placeholder="e.g. CBC"></label><div class="form-row"><label>Sample type<input formControlName="sampleType" placeholder="e.g. Blood"></label><label>Price (₹)<input type="number" min="0.01" step="0.01" formControlName="price" placeholder="0.00"></label></div><label>Normal range<input formControlName="normalRange" placeholder="e.g. 4.5–11.0 x10⁹/L"></label><button class="primary" [disabled]="saving || form.invalid">{{ saving ? 'Saving…' : 'Add pathology test' }}</button></form>
<p class="feedback success" *ngIf="message">{{ message }}</p><p class="feedback error" *ngIf="error">{{ error }}</p></section>
<section class="card table-card"><div class="card-heading"><div><h2>Available tests</h2><p>Search and review your test catalogue</p></div></div><div class="search"><span>⌕</span><input placeholder="Search by test name" (input)="search($any($event.target).value)"></div>
<p *ngIf="loading" class="muted">Loading tests…</p><div class="table-wrap" *ngIf="!loading"><table><thead><tr><th>TEST</th><th>SAMPLE</th><th>NORMAL RANGE</th><th>PRICE</th></tr></thead><tbody><tr *ngFor="let test of tests"><td><strong>{{ test.testName }}</strong><small class="code">{{ test.testCode }}</small></td><td>{{ test.sampleType }}</td><td>{{ test.normalRange }}</td><td>₹{{ test.price | number:'1.2-2' }}</td></tr></tbody></table><p class="empty" *ngIf="tests.length===0">No tests found. Add one to get started.</p></div></section></div>` })
export class TestMasterComponent implements OnInit {
  private api = inject(PathologyApiService); private fb = inject(FormBuilder);
  form = this.fb.group({ testName: ['', [Validators.required, Validators.maxLength(100)]], testCode: ['', [Validators.required, Validators.maxLength(50)]], sampleType: ['', [Validators.required, Validators.maxLength(50)]], normalRange: ['', [Validators.required, Validators.maxLength(100)]], price: [null as number | null, [Validators.required, Validators.min(0.01)]] });
  tests: PathologyTest[] = []; loading = false; saving = false; message = ''; error = '';
  ngOnInit() { this.load(); }
  search(value: string) { this.api.tests(value).subscribe({ next: x => this.tests = x, error: e => this.error = this.messageOf(e) }); }
  load() { this.loading = true; this.api.tests().subscribe({ next: x => { this.tests = x; this.loading = false; }, error: e => { this.error = this.messageOf(e); this.loading = false; } }); }
  save() { if (this.form.invalid) return; this.saving = true; this.error = ''; this.message = ''; this.api.addTest(this.form.getRawValue() as any).subscribe({ next: () => { this.message = 'Pathology test added.'; this.form.reset(); this.saving = false; this.load(); }, error: e => { this.error = this.messageOf(e); this.saving = false; } }); }
  private messageOf(e: any) { return e.error?.message ?? 'Could not connect to the server. Check that the backend is running.'; }
}
