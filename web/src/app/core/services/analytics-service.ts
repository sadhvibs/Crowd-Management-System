
import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface AnalyticsPayload {
    siteId: string;
    fromUtc: number;
    toUtc: number;
}

export interface EntryExitPayload {
  siteId: string;
  fromUtc: number;
  toUtc: number;
  pageSize: number;
  pageNumber: number;
  totalPages: number;
  totalRecords: number;
}

export interface EntryRecord {
  personId: string;
  personName: string;
  zoneId: string;
  zoneName: string;
  severity: string;
  entryUtc: number;
  entryLocal: string;
  exitUtc: number;
  exitLocal: string;
  dwellMinutes: number;
}

export interface EntryExitResponse {
  siteId: string;
  totalRecords: number;
  totalPages: number;
  pageNumber: number;
  pageSize: number;
  records: EntryRecord[];
}


@Injectable({
    providedIn: 'root'
})
export class AnalyticsService {

    private readonly apiUrl =
        'https://hiring-dev.internal.kloudspot.com/api';

    constructor(private http: HttpClient) { }

    getOccupancy(payload: AnalyticsPayload): Observable<unknown> {
        return this.http.post<unknown>(
            `${this.apiUrl}/analytics/occupancy`,
            payload
        );
    }
    getFootfall(payload: AnalyticsPayload): Observable<unknown> {
        return this.http.post<unknown>(
            `${this.apiUrl}/analytics/footfall`,
            payload
        );
    }

    getDwell(payload: AnalyticsPayload): Observable<unknown> {
        return this.http.post<unknown>(
            `${this.apiUrl}/analytics/dwell`,
            payload
        );
    }

    getSites(): Observable<unknown> {
        return this.http.get<unknown>(
            `${this.apiUrl}/sites`
        );
    }

    getEntryExit(payload: EntryExitPayload): Observable<EntryExitResponse> {
        return this.http.post<EntryExitResponse>(
            `${this.apiUrl}/analytics/entry-exit`,
            payload
        );
    }
}
