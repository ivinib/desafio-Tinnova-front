export interface LoginResponse {
  token: string;
  tokenType: string;
}

export interface Vehicle {
  idVehicle?: number;
  licensePlate: string;
  brand: string;
  year: number;
  color: string;
  priceInUSD?: number;
  priceInBRL: number; 
  currency?: number;
  active?: boolean;
}

export interface ReportBrandDTO {
  brand: string;
  quantityVehicles: number;
  avgPrice: number;
}

export interface PageableResponse<T> {
  content: T[];
  totalElements: number;
  size: number;
  number: number;
}
