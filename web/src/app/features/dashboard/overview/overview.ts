import { Component, OnInit } from '@angular/core';
import { StatCard } from './components/stat-card/stat-card';
import { DemographicChart } from './components/demographic-chart/demographic-chart';
import { OccupancyChart } from './components/occupancy-chart/occupancy-chart';
import { AnalyticsService, AnalyticsPayload } from '../../../core/services/analytics-service';
import { ChangeDetectorRef } from '@angular/core';

@Component({
  imports: [
    StatCard,
    OccupancyChart,
    DemographicChart
  ],
  selector: 'app-overview',
  standalone: true,
  styleUrl: './overview.scss',
  templateUrl: './overview.html',
})

export class Overview implements OnInit {
  siteId = '';
  liveOccupancy: string | number = '--';
  todayFootfall: string | number = '--';
  averageDwellTime: string | number = '--';

  constructor(private analyticsService: AnalyticsService, private cdr: ChangeDetectorRef) { }

  ngOnInit(): void {
    this.loadSites();
  }

  loadSites(): void {
    this.analyticsService.getSites().subscribe({
      next: (response: any) => {
        console.log('Sites response:', response);
        if (response.length > 0) {
          this.siteId = response[0].siteId;

          console.log('Selected Site ID:', this.siteId);

          this.loadDashboardStats();
        }
      },
      error: (error) => {
        console.error('Sites API failed:', error.status, error.error);
      }
    });
  }

  loadDashboardStats(): void {
    const now = Math.floor(Date.now() / 1000);

    const payload: AnalyticsPayload = {
      siteId: this.siteId,
      fromUtc: now - (24 * 60 * 60),
      toUtc: now
    };

    this.analyticsService.getOccupancy(payload).subscribe({
      next: (response: any) => {
        this.liveOccupancy = response?.buckets?.[0]?.avg ?? '--';
        this.cdr.detectChanges();
      },
      error: (error) => console.error('Occupancy API failed:', error)
    });


    this.analyticsService.getFootfall(payload).subscribe({
      next: (response: any) => {
        console.log('Footfall API response:', response);
        this.todayFootfall = response?.footfall ?? '--';
        this.cdr.detectChanges();
      },
      error: (error) => {
        console.error('Footfall API failed:', error.status);
      }
    });

    this.analyticsService.getDwell(payload).subscribe({
      next: (response: any) => {
        console.log('Dwell time API response:', response);
        this.averageDwellTime = response?.avgDwellMinutes ?? '--';
        this.cdr.detectChanges();
      },
      error: (error) => {
        console.error('Avg Dwell API failed:', error.status);
      }
    });

  }
}