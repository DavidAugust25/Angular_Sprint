import { Component, inject, Input, OnChanges, SimpleChanges } from '@angular/core';
import { Dashboard } from '../../services/dashboard';

@Component({
  selector: 'app-car-table',
  templateUrl: './car-table.html',
  styleUrls: ['./car-table.css'],
})
export class CarTable implements OnChanges {
  dashboardService = inject(Dashboard);

  @Input() vin = '';
  @Input() vehicleData: {
    id: number;
    odometro: number;
    nivelCombustivel: number;
    status: string;
    lat: number;
    long: number;
  } | null = null;

  // Writable label properties
  odometroLabel = '—';
  fuelLabel = '—';
  statusLabel = '—';
  latitudeLabel = '—';
  longitudeLabel = '—';

  ngOnChanges(changes: SimpleChanges) {
    if (changes['vehicleData'] && this.vehicleData) {
      this.odometroLabel = `${this.vehicleData.odometro} Km`;
      this.fuelLabel = `${this.vehicleData.nivelCombustivel}%`;
      this.statusLabel = this.vehicleData.status?.toUpperCase() ?? '—';
      this.latitudeLabel = `${this.vehicleData.lat}`;
      this.longitudeLabel = `${this.vehicleData.long}`;
    }
  }

  onVinChange(event: Event) {
    const vin = (event.target as HTMLInputElement).value;
    this.dashboardService.getVinInfos(vin).subscribe({
      error: () => {},
      next: (VinInfos) => {
        this.odometroLabel = `${VinInfos.odometro} Km`;
        this.fuelLabel = `${VinInfos.nivelCombustivel}%`;
        this.statusLabel = VinInfos.status.toUpperCase();
        this.latitudeLabel = `${VinInfos.lat}`;
        this.longitudeLabel = `${VinInfos.long}`;
      },
    });
  }
}
