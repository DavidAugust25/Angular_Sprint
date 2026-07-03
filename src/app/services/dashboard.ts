import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';
import { Veiculo } from '../models/car';

@Injectable({
  providedIn: 'root',
})
export class Dashboard {
  private readonly apiUrl = 'http://localhost:3001';
  private readonly http = inject(HttpClient);

  getVeiculos(): Observable<Veiculo[]> {
    return this.http
      .get<{ vehicles?: Veiculo[] }>(`${this.apiUrl}/vehicles`)
      .pipe(map((response) => response?.vehicles ?? []));
  }

  getVinInfos(vin: string): Observable<{
    id: number;
    odometro: number;
    nivelCombustivel: number;
    status: string;
    lat: number;
    long: number;
  }> {
    return this.http.post<{
      id: number;
      odometro: number;
      nivelCombustivel: number;
      status: string;
      lat: number;
      long: number;
    }>(`${this.apiUrl}/vehicleData`, { vin });
  }
}
