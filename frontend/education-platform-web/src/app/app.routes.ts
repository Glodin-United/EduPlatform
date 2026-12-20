import { Routes } from '@angular/router';
import { PageComponent } from './pages/page.component';

export const routes: Routes = [
  { path: '', component: PageComponent, data: { pageKey: 'home' } },
  { path: 'ueber-uns', component: PageComponent, data: { pageKey: 'about' } },
  { path: 'vision-mission', component: PageComponent, data: { pageKey: 'vision' } },
  { path: 'organisation', component: PageComponent, data: { pageKey: 'organization' } },
  { path: 'praesidium', component: PageComponent, data: { pageKey: 'presidium' } },
  { path: 'team', component: PageComponent, data: { pageKey: 'team' } },
  { path: 'ressorts', component: PageComponent, data: { pageKey: 'departments' } },
  { path: 'projekte', component: PageComponent, data: { pageKey: 'projects' } },
  { path: 'bildung-forschung', component: PageComponent, data: { pageKey: 'education' } },
  { path: 'mitwirken', component: PageComponent, data: { pageKey: 'participate' } },
  { path: 'aktuelles', component: PageComponent, data: { pageKey: 'news' } },
  { path: 'kontakt', component: PageComponent, data: { pageKey: 'contact' } },
  { path: 'impressum', component: PageComponent, data: { pageKey: 'legal' } },
  { path: 'datenschutz', component: PageComponent, data: { pageKey: 'privacy' } },
  { path: '**', redirectTo: '' }
];