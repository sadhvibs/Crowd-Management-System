import { Component, OnDestroy, OnInit } from '@angular/core';
import { Chart, registerables } from 'chart.js';
import { AnalyticsPayload, AnalyticsService } from '../../../../../core/services/analytics-service';

Chart.register(...registerables);

@Component({
  imports: [],
  selector: 'app-occupancy-chart',
  standalone: true,
  styleUrl: './occupancy-chart.scss',
  templateUrl: './occupancy-chart.html',
})
export class OccupancyChart implements OnInit, OnDestroy{ 
   private chart: Chart | undefined;

  siteId = '';

  constructor(private analyticsService: AnalyticsService) {}

  ngOnInit(): void {
    this.loadSites();
  }

  loadSites(): void {
    this.analyticsService.getSites().subscribe({
      next: (response: any) => {
        if (response?.length) {
          this.siteId = response[0].siteId;
          this.loadOccupancy();
        }
      },
      error: (error: any) => console.error('Failed to load sites', error)
    });
  }

  loadOccupancy(): void {
    const now = Math.floor(Date.now() / 1000);

    const payload: AnalyticsPayload = {
      siteId: this.siteId,
      fromUtc: now - 24 * 60 * 60,
      toUtc: now
    };

    this.analyticsService.getOccupancy(payload).subscribe({
      next: (response: any) => {
        const buckets = response?.buckets ?? [];

        const labels = buckets.map((bucket: any) => bucket.local);
        const values = buckets.map((bucket: any) => bucket.avg);

        this.createChart(labels, values);
      },
      error: (error: any) => console.error('Occupancy API failed', error)
    });
  }

  createChart(labels: string[], values: number[]): void {
    const canvas = document.getElementById('occupancyChart') as HTMLCanvasElement;

    if (this.chart) {
      this.chart.destroy();
    }

    this.chart = new Chart(canvas, {
      type: 'line',
      data: {
        labels,
        datasets: [
          {
            label: 'Occupancy',
            data: values,
            borderColor: '#4f46e5',
            backgroundColor: 'rgba(79, 70, 229, 0.1)',
            fill: true,
            tension: 0.3,
            pointRadius: 3
          }
        ]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
          legend: {
            display: true
          }
        },
        scales: {
          x: {
            title: {
              display: true,
              text: 'Time'
            }
          },
          y: {
            beginAtZero: true,
            title: {
              display: true,
              text: 'Occupancy Count'
            }
          }
        }
      }
    });
  }

  ngOnDestroy(): void {
    this.chart?.destroy();
  }
}