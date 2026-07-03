import { Component, inject, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { Card } from '../../components/card/card';
import { CarTable } from '../../components/car-table/car-table';
import { Dashboard } from '../../services/dashboard';
import { Veiculo } from '../../models/car';

@Component({
  selector: 'app-dashboard',
  imports: [Card, CarTable],
  templateUrl: './dashboard.component.html',
  styleUrl: './dashboard.component.css',
})
export class DashboardComponent implements OnInit {
  dashboardService = inject(Dashboard);
  router = inject(Router);

  veiculos: Veiculo[] = [];
  vehicleData: {
    id: number;
    odometro: number;
    nivelCombustivel: number;
    status: string;
    lat: number;
    long: number;
  } | null = null;

  veiculoSelecionado: Veiculo = {
    id: -1,
    connected: 0,
    volumetotal: 0,
    softwareUpdates: 0,
    vehicle: 'Selecione um veículo',
    vin: '',
    img: '',
  };

  ngOnInit() {
    this.dashboardService.getVeiculos().subscribe({
      error: () => {
        this.veiculos = [];
        this.vehicleData = null;
      },
      next: (veiculos) => {
        this.veiculos = veiculos ?? [];

        if (this.veiculos.length > 0) {
          const firstVehicle = this.veiculos[0];
          this.veiculoSelecionado = {
            ...firstVehicle,
            vin: this.getVinForVehicle(firstVehicle.id),
          };
          this.loadVehicleData(this.veiculoSelecionado.vin);
        }
      },
    });
  }

  logout() {
    sessionStorage.clear();
    this.router.navigate(['/']);
  }

  onSelect(event: Event) {
    const id = Number((event.target as HTMLSelectElement).value);
    const carroAtual = this.veiculos.find((veiculo) => veiculo.id === id);

    if (carroAtual) {
      this.veiculoSelecionado = {
        ...carroAtual,
        vin: this.getVinForVehicle(carroAtual.id),
      };
      this.loadVehicleData(this.veiculoSelecionado.vin);
    }
  }

  getVehicleImage(img?: string): string {
    if (!img) {
      return this.getPlaceholderImage(this.veiculoSelecionado?.vehicle || 'Veículo');
    }

    if (/^https?:\/\//i.test(img) || img.startsWith('data:')) {
      return img;
    }

    const normalizedPath = img.replace(/^\/+/, '').replace(/^img\//, '');
    return `http://localhost:3001/img/${normalizedPath}`;
  }

  private loadVehicleData(vin: string) {
    if (!vin) {
      this.vehicleData = null;
      return;
    }

    this.dashboardService.getVinInfos(vin).subscribe({
      error: () => {
        this.vehicleData = null;
      },
      next: (data) => {
        this.vehicleData = data;
      },
    });
  }

  private getVinForVehicle(vehicleId: number): string {
    const vinMap: Record<number, string> = {
      1: '2FRHDUYS2Y63NHD22454',
      2: '2RFAASDY54E4HDU34874',
      3: '2FRHDUYS2Y63NHD22455',
      4: '2RFAASDY54E4HDU34875',
    };

    return vinMap[vehicleId] ?? '';
  }

  private getPlaceholderImage(vehicleName: string): string {
    return `https://placehold.co/600x400?text=${encodeURIComponent(vehicleName)}`;
  }
}
