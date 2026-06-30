import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, ReactiveFormsModule } from '@angular/forms';
import { Router, RouterModule } from '@angular/router';
import { VehicleService } from '../../services/vehicle';
import { AuthService } from '../../services/auth';
import { Vehicle } from '../../models/vehicle.model';

@Component({
  selector: 'app-vehicle-list',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, RouterModule],
  templateUrl: './vehicle-list.html',
  styleUrls: ['./vehicle-list.css']
})
export class VehicleListComponent implements OnInit {
  filterForm: FormGroup;
  vehicles: Vehicle[] = [];
  
  currentPage = 0;
  pageSize = 10;
  totalElements = 0;
  totalPages = 0;

  constructor(
    private fb: FormBuilder,
    private vehicleService: VehicleService,
    public authService: AuthService,
    private router: Router
  ) {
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
  }

  loadVehicles(): void {
    const filters = this.filterForm.value;
    this.vehicleService.list(filters, this.currentPage, this.pageSize).subscribe({
      next: (res) => {
        this.vehicles = res.content;
        this.totalElements = res.totalElements;

        this.totalPages = Math.ceil(res.totalElements / this.pageSize);
      },
      error: (err) => {
        console.error('Erro ao carregar veículos', err);
      }
    });
  }

  onFilter(): void {
    this.currentPage = 0; 
    this.loadVehicles();
  }

  onClearFilters(): void {
    this.filterForm.reset();
    this.onFilter();
  }

  changePage(page: number): void {
    if (page >= 0 && page < this.totalPages) {
      this.currentPage = page;
      this.loadVehicles();
    }
  }

  onDelete(id: number | undefined): void {
    if (!id) return;
    if (confirm('Deseja realmente aplicar a remoção lógica (Soft Delete) neste veículo?')) {
      this.vehicleService.delete(id).subscribe({
        next: () => {
          alert('Veículo removido logicamente com sucesso!');
          this.loadVehicles(); 
        },
        error: (err) => {
          alert(err.error?.message || 'Erro ao deletar veículo.');
        }
      });
    }
  }

  logout(): void {
    this.authService.logout();
    this.router.navigate(['/login']);
  }
}