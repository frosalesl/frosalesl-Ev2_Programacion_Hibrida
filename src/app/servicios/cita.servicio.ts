import { Injectable } from '@angular/core';
import { DatabaseServicio } from './database.servicio';

export interface Cita {
  id?: number;
  frase: string;
  autor: string;
}

@Injectable({ providedIn: 'root' })
export class CitaServicio {
  private permitirBorrar: boolean = true;

  constructor(private db: DatabaseServicio) {}

  async inicializar() {
    await this.db.iniciarDB();
  }

  async obtenerCitas(): Promise<Cita[]> {
    return await this.db.obtenerCitas();
  }

  async agregarCita(frase: string, autor: string) {
    await this.db.agregarCita(frase, autor);
  }

  async eliminarCita(id: number) {
    await this.db.eliminarCita(id);
  }

  async getPermitirBorrar() { return this.permitirBorrar; }
  async setPermitirBorrar(valor: boolean) { this.permitirBorrar = valor; }
}