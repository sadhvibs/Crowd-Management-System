import { Component, OnInit } from '@angular/core';
import { MATERIAL_MODULES } from '../../../shared/material';
import { PageEvent } from '@angular/material/paginator';
import { AnalyticsService, EntryRecord, EntryExitPayload } from '../../../core/services/analytics-service';

@Component({
  imports: [
    ...MATERIAL_MODULES
  ],
  selector: 'app-crowd-entries',
  standalone: true,
  styleUrl: './crowd-entries.scss',
  templateUrl: './crowd-entries.html',
})
export class CrowdEntries implements OnInit {
  displayedColumns: string[] = [
    'personName',
    'gender',
    'entryLocal',
    'exitLocal',
    'dwellMinutes'
  ];

  siteId = '';
  entries: EntryRecord[] = [];

  currentPage = 1;
  pageSize = 50;
  totalRecords = 0;
  totalPages = 0;

  isLoading = false;

  constructor(private analyticsService: AnalyticsService) { }

  ngOnInit(): void {
    this.loadSites();
  }

  loadSites(): void {
    this.analyticsService.getSites().subscribe({
      next: (response: any) => {
        console.log('Sites response:', response);
        if (response?.length > 0) {
          this.siteId = response[2].siteId;
          this.loadEntries();
        }
      },
      error: (error) => {
        console.error('Sites API failed:', error);
      }
    });
  }

  loadEntries(): void {
    this.isLoading = true;

    const now = Math.floor(Date.now() / 1000);

    const payload: EntryExitPayload = {
      siteId: this.siteId,
      fromUtc: now - (24 * 60 * 60),
      toUtc: now,
      pageSize: this.pageSize,
      pageNumber: this.currentPage,
      totalPages: this.totalPages,
      totalRecords: this.totalRecords
    };

    this.analyticsService.getEntryExit(payload).subscribe({
      next: (response) => {
        console.log('Entry-Exit response:', response);

        this.entries = response.records;
        this.totalRecords = response.totalRecords;
        this.totalPages = response.totalPages;

        this.isLoading = false;
      },
      error: (error) => {
        console.error('Entry-Exit API failed:', error);
        this.isLoading = false;
      }
    });
  }

  onPageChange(event: PageEvent): void {
    this.currentPage = event.pageIndex + 1;
    this.pageSize = event.pageSize;

    this.loadEntries();
  }
}
