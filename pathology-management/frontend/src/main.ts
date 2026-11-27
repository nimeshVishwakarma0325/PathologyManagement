import { bootstrapApplication } from '@angular/platform-browser';
import { provideRouter } from '@angular/router';
import { provideHttpClient } from '@angular/common/http';
import { AppComponent } from './app/app.component';
import { TestMasterComponent } from './app/test-master.component';
import { OrdersComponent } from './app/orders.component';
import { ResultsComponent } from './app/results.component';

bootstrapApplication(AppComponent, { providers: [provideHttpClient(), provideRouter([
  { path: '', redirectTo: 'tests', pathMatch: 'full' },
  { path: 'tests', component: TestMasterComponent },
  { path: 'orders', component: OrdersComponent },
  { path: 'results', component: ResultsComponent },
  { path: '**', redirectTo: 'tests' }
])] }).catch(error => console.error(error));
