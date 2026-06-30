import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivatedRoute, Router, RouterModule } from '@angular/router';
import { VehicleService } from '../../services/vehicle';
import { Vehicle } from '../../models/vehicle.model';

@Component({
  selector: 'app-vehicle-form',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, RouterModule],
  templateUrl: './vehicle-form.html',
  styleUrls: ['./vehicle-form.css']
})
export class VehicleFormComponent implements OnInit {
  vehicleForm: FormGroup;
  isEditMode = false;
  vehicleId?: number;
  errorMessage: string | null = null;

  constructor(
    private fb: FormBuilder,
    private vehicleService: VehicleService,
    private router: Router,
    private route: ActivatedRoute,
    private cdr: ChangeDetectorRef
  ) {
    this.vehicleForm = this.fb.group({
      licensePlate: ['', [Validators.required, Validators.pattern(/^[A-Za-z]{3}[0-9][A-Za-z0-9][0-9]{2}$/)]],
      brand: ['', [Validators.required]],
      year: ['', [Validators.required, Validators.min(1900)]],
      color: ['', [Validators.required]],
      price: ['', [Validators.required, Validators.min(0)]]
    });
  }

  ngOnInit(): void {
    const idParam = this.route.snapshot.paramMap.get('id');
    if (idParam) {
      this.isEditMode = true;
      this.vehicleId = +idParam;
      this.loadVehicleData(this.vehicleId);
    }
  }

  loadVehicleData(id: number): void {
    this.vehicleService.findById(id).subscribe({
      next: (vehicle) => {
        this.vehicleForm.patchValue({
          licensePlate: vehicle.licensePlate,
          brand: vehicle.brand,
          year: vehicle.year,
          color: vehicle.color,
          price: vehicle.priceInBRL
        });
        this.cdr.detectChanges();
      },
      error: (err) => {
        this.errorMessage = err.error?.message || 'Erro ao carregar os dados do veículo.';
        this.cdr.detectChanges();
      }
    });
  }

  onSubmit(): void {
  if (this.vehicleForm.invalid) return;

  this.errorMessage = null;
  
  const rawVehicle = this.vehicleForm.value;
  const vehicleData: Vehicle = {
    ...rawVehicle,
    licensePlate: rawVehicle.licensePlate.trim().toUpperCase()
  };

  if (this.isEditMode && this.vehicleId) {
    this.vehicleService.updateTotal(this.vehicleId, vehicleData).subscribe({
      next: () => {
        alert('Veículo atualizado com sucesso!');
        this.router.navigate(['/veiculos']);
      },
      error: (err) => this.handleError(err)
    });
  } else {
    this.vehicleService.create(vehicleData).subscribe({
      next: () => {
        alert('Veículo cadastrado com sucesso!');
        this.router.navigate(['/veiculos']);
      },
      error: (err) => this.handleError(err)
    });
  }
}

  private handleError(err: any): void {
    if (err.error?.fieldErrors && err.error.fieldErrors.length > 0) {
      this.errorMessage = err.error.fieldErrors.map((f: any) => f.message).join(' | ');
    } else {
      this.errorMessage = err.error?.message || 'Ocorreu um erro ao salvar o veículo.';
    }
    this.cdr.detectChanges();
  }
}