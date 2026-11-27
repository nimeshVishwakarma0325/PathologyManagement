import { Component } from '@angular/core';
import { RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';

@Component({ selector: 'app-root', standalone: true, imports: [RouterOutlet, RouterLink, RouterLinkActive], template: `
<header class="topbar"><a class="brand" routerLink="/tests"><span class="brand-icon">✚</span> Pathology <small>LAB MANAGEMENT</small></a><nav><a routerLink="/tests" routerLinkActive="active">Test Master</a><a routerLink="/orders" routerLinkActive="active">Test Orders</a><a routerLink="/results" routerLinkActive="active">Result Entry</a></nav></header>
<main class="shell"><router-outlet /></main>` })
export class AppComponent {}
