import { Injectable } from '@angular/core';

export interface Cita {
  frase: string;
  autor: string;
}

@Injectable({
  providedIn: 'root'
})
export class CitaServicio {

  private citas: Cita[] = [
    { frase: 'Donde haya un árbol que plantar, plántalo tú. Donde haya un error que enmendar, enmiéndalo tú.', autor: 'Gabriela Mistral' },
    { frase: 'Para que nada nos amarre, que no nos una nada.', autor: 'Pablo Neruda' },
    { frase: 'Lo que más temo es el poder con impunidad.', autor: 'Isabel Allende' }
  ];

  obtenerCitas(): Cita[] {
    return this.citas;
  }

  obtenerCitaAleatoria(): Cita {
    const indice = Math.floor(Math.random() * this.citas.length);
    return this.citas[indice];
  }

  agregarCita(cita: Cita): void {
    this.citas.push(cita);
  }

  eliminarCita(indice: number): void {
    this.citas.splice(indice, 1);
  }
}