import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { ContentCard, SitePage, sitePages } from '../site-content';

@Component({
  selector: 'glodin-page',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './page.component.html'
})
export class PageComponent implements OnInit {
  pageKey = 'home';
  page: SitePage | undefined;

  constructor(private readonly route: ActivatedRoute) {}

  ngOnInit(): void {
    this.route.data.subscribe(data => {
      this.pageKey = String(data['pageKey'] ?? 'home');
      this.page = sitePages[this.pageKey];
    });
  }

  trackCard(index: number, card: ContentCard): string {
    return card.title + index;
  }
}