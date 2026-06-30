import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, ReactiveFormsModule } from '@angular/forms';
import { Router, RouterModule } from '@angular/router';
import { VehicleService } from '../../services/vehicle';
import { AuthService } from '../../services/auth';
import { Vehicle } from '../../models/vehicle.model';
import { ReportBrandDTO } from '../../models/vehicle.model'; 

@Component({
  selector: 'app-vehicle-list',
  standalone: true,
  imports: [
    CommonModule, 
    ReactiveFormsModule,
    RouterModule
  ],
  templateUrl: './vehicle-list.html',
  styleUrls: ['./vehicle-list.css']
})
export class VehicleListComponent implements OnInit {
  filterForm: FormGroup;
  vehicles: Vehicle[] = [];
  brandReports: any[] = [];
  
  currentPage = 0;
  pageSize = 10;
  totalElements = 0;
  totalPages = 0;

  constructor(
    private fb: FormBuilder,
    private vehicleService: VehicleService,
    public authService: AuthService,
    private router: Router,
    private cdr: ChangeDetectorRef
  ) {
    // Inicialização do formulário reativo
    this.filterForm = this.fb.group({
      brand: [''],
      year: [''],
      color: [''],
      minPrice: [''],
      maxPrice: ['']
    });
  }

  ngOnInit(): void {
    this.loadVehicles();
    this.loadBrandReports();
  }

  loadVehicles(): void {
    const filters = this.filterForm.value;
    this.vehicleService.list(filters, this.currentPage, this.pageSize).subscribe({
      next: (res) => {
        this.vehicles = res.content;
        this.totalElements = res.totalElements;
        this.totalPages = Math.ceil(res.totalElements / this.pageSize);
        this.cdr.detectChanges();
      },
      error: (err) => console.error('Erro ao carregar veículos', err)
    });
  }

  loadBrandReports(): void {
    this.vehicleService.getReportByBrand().subscribe({
      next: (reports) => {
        this.brandReports = reports;
        this.cdr.detectChanges(); // Força a atualização dos dados na tela
      },
      error: (err) => console.error('Erro ao carregar relatórios', err)
    });
  }

  onFilter(): void {
    this.currentPage = 0;
    this.loadVehicles();
  }

  onClearFilters(): void {
    this.filterForm.reset();
    this.onFilter();
    this.loadBrandReports();
  }

  changePage(page: number): void {
    if (page >= 0 && page < this.totalPages) {
      this.currentPage = page;
      this.loadVehicles();
    }
  }

  onDelete(id: number | undefined): void {
    if (!id) return;
    if (confirm('Deseja aplicar a remoção lógica neste veículo?')) {
      this.vehicleService.delete(id).subscribe({
        next: () => {
          alert('Veículo removido logicamente!');
          this.loadVehicles();
        },
        error: (err) => alert(err.error?.message || 'Erro ao deletar.')
      });
    }
  }

  logout(): void {
    this.authService.logout();
    this.router.navigate(['/login']);
  }
}
